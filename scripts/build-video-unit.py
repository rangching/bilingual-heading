#!/usr/bin/env python3
"""把影片流水線的輸出轉成網站影片課。

用法：
  build-video-unit.py --book 1 --unit <影片單元資料夾>                    只更新小節與逐字稿
  build-video-unit.py --book 1 --unit <影片單元資料夾> --youtube <影片ID>  同時上線（影片須為不公開或公開）
  build-video-unit.py --book 22 --youtube <影片ID> --duration <秒>       網頁資料已備好時只上線，不重建逐字稿與小測驗
  build-video-unit.py --book 1 --unpublish                              下架，隱藏全站入口

讀取 *_chapters.json（小節）與 *_bilingual.srt（中英字幕，每段第一行中文、第二行英文；
只有英文時中文留空）。輸出 public/video/bNN.json，並更新 src/data/videoPublish.json。
單元內有 web/lesson.json（標題、摘要、5 題小測驗）時，一併寫入 src/data/videoLessons.json；
Book 1 的內容寫在 src/data/videos.ts，沒有這個檔。
執行後要再跑 npm run build:index 與 npm run verify:data。
"""
import argparse
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PUBLISH = ROOT / "src/data/videoPublish.json"
LESSONS = ROOT / "src/data/videoLessons.json"
LESSON_KEYS = {"id", "bookId", "titleEn", "titleZh", "summaryZh", "quizzes"}
QUIZ_KEYS = {"id", "bookId", "skill", "stemEn", "options", "correctIndex", "explanationEn", "explanationZh"}
SKILLS = {"grammar", "tense", "vocabulary", "context"}
CJK = re.compile(r"[\u3400-\u9fff]")


def one(unit: Path, pattern: str) -> Path:
    found = sorted(unit.glob(pattern))
    if len(found) != 1:
        sys.exit(f"✗ {unit} 內應該剛好有 1 個 {pattern}，實際 {len(found)} 個")
    return found[0]


def seconds(stamp: str) -> float:
    h, m, s = stamp.strip().replace(",", ".").split(":")
    return round(int(h) * 3600 + int(m) * 60 + float(s), 2)


def parse_srt(path: Path) -> list[dict]:
    lines = []
    for block in re.split(r"\n\s*\n", path.read_text(encoding="utf-8-sig").replace("\r\n", "\n").strip()):
        rows = block.split("\n")
        at = next((i for i, r in enumerate(rows) if "-->" in r), None)
        if at is None:
            sys.exit(f"✗ 字幕段落沒有時間碼：{block[:60]!r}")
        start, end = rows[at].split("-->")
        text = [r.strip() for r in rows[at + 1:] if r.strip()]
        # 對話段落可能只有英文字幕，不能只靠行序判斷；中文行一定排在英文行前面
        if len(text) > 1:
            zh, en = text[0], " ".join(text[1:])
        else:
            only = text[0] if text else ""
            zh, en = (only, "") if CJK.search(only) else ("", only)
        lines.append({"t": seconds(start), "end": seconds(end), "zh": zh, "en": en})
    return lines


def write_lesson(book: int, path: Path) -> None:
    lesson = json.loads(path.read_text())
    if set(lesson) != LESSON_KEYS or lesson["bookId"] != book or lesson["id"] != f"b{book:02d}-video":
        sys.exit(f"✗ {path} 欄位或冊別不符")
    for q in lesson["quizzes"]:
        if set(q) != QUIZ_KEYS or q["skill"] not in SKILLS or len(q["options"]) != 4 or q["correctIndex"] not in range(4):
            sys.exit(f"✗ {path} 題目 {q.get('id')} 格式不符")
    lessons = json.loads(LESSONS.read_text()) if LESSONS.exists() else {}
    lessons[str(book)] = lesson
    ordered = {k: lessons[k] for k in sorted(lessons, key=int)}
    LESSONS.write_text(json.dumps(ordered, ensure_ascii=False, indent=2) + "\n")
    print(f"✓ {LESSONS.relative_to(ROOT)}：Book {book}「{lesson['titleZh']}」")


def main() -> None:
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("--book", type=int, required=True, choices=range(1, 31), metavar="1-30")
    p.add_argument("--unit", type=Path)
    p.add_argument("--youtube", help="11 碼 YouTube 影片編號")
    p.add_argument("--duration", type=float, help="片長（秒）；不指定時取最後一句字幕結尾")
    p.add_argument("--unpublish", action="store_true")
    a = p.parse_args()

    published = json.loads(PUBLISH.read_text())
    if a.unpublish:
        published.pop(str(a.book), None)
    else:
        if not a.unit and not a.youtube:
            sys.exit("✗ 請用 --unit 指定影片單元資料夾，或用 --youtube 直接上線已備好的冊別")
        if a.youtube and not re.fullmatch(r"[\w-]{11}", a.youtube):
            sys.exit(f"✗ YouTube 編號應為 11 碼：{a.youtube}")
        out = ROOT / f"public/video/b{a.book:02d}.json"
        if a.unit:
            lesson = a.unit / "web/lesson.json"
            if lesson.exists():
                write_lesson(a.book, lesson)
            elif a.book != 1:
                sys.exit(f"✗ 找不到 {lesson}")
            chapters = json.loads(one(a.unit, "*_chapters.json").read_text())
            segments = [{"t": round(c["t"], 2), "title": c["title"]} for c in chapters]
            lines = parse_srt(one(a.unit, "*_bilingual.srt"))
            out.parent.mkdir(parents=True, exist_ok=True)
            out.write_text(json.dumps({"segments": segments, "lines": lines}, ensure_ascii=False, separators=(",", ":")) + "\n")
            print(f"✓ {out.relative_to(ROOT)}：{len(segments)} 個小節、{len(lines)} 句")
        elif not out.exists():
            sys.exit(f"✗ 還沒有 {out.relative_to(ROOT)}，請加上 --unit 先產生")
        else:
            lines = json.loads(out.read_text())["lines"]
        if a.youtube:
            duration = round(a.duration or lines[-1]["end"])
            published[str(a.book)] = {"youtubeId": a.youtube, "durationSec": duration}
            print(f"✓ 上線 Book {a.book}：{a.youtube}（{duration} 秒）")

    ordered = {k: published[k] for k in sorted(published, key=int)}
    PUBLISH.write_text(json.dumps(ordered, indent=2) + "\n")
    print("接著執行：npm run build:index && npm run verify:data")


if __name__ == "__main__":
    main()
