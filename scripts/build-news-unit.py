#!/usr/bin/env python3
"""把時事週報的單元（weekly_brief/weeks/<週>/<主題>/）轉成網站的「時事週報」資料。

用法（需要 PyYAML，請用 ~/.manim-env/bin/python 執行）：
  build-news-unit.py <單元資料夾>                       影片 ID 取 weekly_brief/uploads.jsonl 中同單元最新一筆
  build-news-unit.py <單元資料夾> --video-id <影片ID>    直接指定影片 ID
  build-news-unit.py <單元資料夾> --out-dir <暫存夾>     寫到暫存夾（內含 src/data、public/news），不動網站
  build-news-unit.py --remove 2027-W01-law          下架：刪掉列表項目與詳細資料

讀取 lesson.yaml、*_timeline.json（片長）、*_chapters.json（小節）、*_bilingual.srt（逐字稿），
寫入 src/data/news.json（列表摘要）、public/news/<id>.json（逐字稿、術語、句型、測驗、出處）
與 public/news/<id>.jpg（縮圖，取 1080p 成片第 4 秒的片頭標題畫面，需要 ffmpeg）。
同一單元重複執行會覆蓋原本那筆，不會重複。沒有影片 ID，或影片在 YouTube 上還不能播放（私人、處理中），
就拒絕寫入；離線時可加 --skip-playable-check 略過後者。執行後要再跑 npm run verify:data。
"""
import argparse
import importlib.util
import json
import re
import subprocess
import sys
import urllib.error
import urllib.request
from pathlib import Path

try:
    import yaml
except ImportError:
    sys.exit("✗ 缺少 PyYAML，請改用 ~/.manim-env/bin/python 執行")

sys.dont_write_bytecode = True
ROOT = Path(__file__).resolve().parent.parent
TOPICS = ["ship", "ally", "strait", "law", "protocol"]
NEWS_ID = re.compile(r"\d{4}-W\d{2}-(?:%s)" % "|".join(TOPICS))
FORBIDDEN = re.compile(r"官校|海官|校徽|ROCNA", re.I)

# 字幕解析沿用影片課的腳本；檔名有連字號，不能直接 import
_spec = importlib.util.spec_from_file_location("build_video_unit", ROOT / "scripts/build-video-unit.py")
video_unit = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(video_unit)


def latest_upload(log: Path, unit_id: str) -> str:
    if not log.exists():
        sys.exit(f"✗ 沒有影片 ID：找不到 {log}，請先上傳影片，或用 --video-id 指定")
    rows = [json.loads(r) for r in log.read_text(encoding="utf-8").splitlines() if r.strip()]
    rows = [r for r in rows if r.get("unit") == unit_id and r.get("id")]
    if not rows:
        sys.exit(f"✗ 沒有影片 ID：{log} 裡沒有 {unit_id} 的上傳紀錄")
    return max(rows, key=lambda r: r.get("time", ""))["id"]


def check_playable(video_id: str) -> None:
    """公開與不公開的影片查得到 oEmbed；私人、已刪除或不存在的查不到。"""
    url = f"https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v={video_id}"
    try:
        urllib.request.urlopen(url, timeout=20).close()
    except urllib.error.HTTPError as e:
        sys.exit(f"✗ 影片 {video_id} 目前不能播放（HTTP {e.code}）。請先改為不公開或公開，再寫入網站")
    except OSError as e:
        sys.exit(f"✗ 無法確認影片 {video_id} 能不能播放（{e}）。請稍後再試，或加 --skip-playable-check")


def patterns_of(sections: dict) -> list[dict]:
    """每個重點的句型，例句取該重點中「亮出句型」那一句之前最近的英文句。"""
    out = []
    for no, point in enumerate(sections["points"]["points"], 1):
        example = None
        for line in (l for l in sections["points"]["lines"] if l.get("point") == no):
            if line["lang"] == "en":
                example = line
            if "pattern" in (line.get("cue") or {}) and example:
                break
        if not example:
            sys.exit(f"✗ 重點 {no} 沒有英文例句")
        out.append({"en": point["pattern"], "zh": point["pattern_zh"],
                    "exampleEn": example["en"], "exampleZh": example["zh"]})
    return out


def briefs_of(sections: dict) -> list[dict]:
    """「換你簡報」的填空句型，示範句是緊接在後的英文句。"""
    lines = sections["brief"]["lines"]
    out = []
    for i, line in enumerate(lines):
        if turn := line.get("turn"):
            answer = next((l for l in lines[i + 1:] if l["lang"] == "en"), None)
            if not answer:
                sys.exit(f"✗ {line['id']} 後面沒有示範句")
            out.append({"pattern": turn["pattern"], "hint": turn["hint"],
                        "answerEn": answer["en"], "answerZh": answer["zh"]})
    return out


def quizzes_of(lesson: dict) -> list[dict]:
    out = []
    for q in lesson["quiz"]:
        if len(q["options"]) != 4 or q["answer"] not in range(4):
            sys.exit(f"✗ 測驗 {q['id']} 要有 4 個選項，answer 為 0–3")
        out.append({"id": f"{lesson['id']}-{q['id']}", "stemEn": q["stem"],
                    "options": [str(o) for o in q["options"]], "correctIndex": q["answer"],
                    "explanationZh": q["explain"]})
    if len(out) != 3:
        sys.exit(f"✗ 測驗應為 3 題，實際 {len(out)} 題")
    return out


def sources_of(lesson: dict) -> list[dict]:
    out = [{"name": s["name"], "title": s["title"], "url": s["url"], "date": str(s["date"]),
            "background": s.get("role") == "background"} for s in lesson["sources"].values()]
    if not out or any(not s["url"].startswith("https://") for s in out):
        sys.exit("✗ 至少要有 1 個出處，而且網址都要是 https")
    return out


def build(unit: Path, video_id: str) -> tuple[dict, dict]:
    lesson = yaml.safe_load((unit / "lesson.yaml").read_text(encoding="utf-8"))
    if lesson["id"] != f"{lesson['week']}-{lesson['topic']}" or not NEWS_ID.fullmatch(lesson["id"]):
        sys.exit(f"✗ 單元代號應為「週次-主題」，主題限 {'、'.join(TOPICS)}：{lesson['id']}")
    sections = {s["key"]: s for s in lesson["sections"]}
    timeline = json.loads(video_unit.one(unit, "*_timeline.json").read_text(encoding="utf-8"))
    chapters = json.loads(video_unit.one(unit, "*_chapters.json").read_text(encoding="utf-8"))
    item = {
        "id": lesson["id"], "week": lesson["week"], "topic": lesson["topic"],
        "titleEn": lesson["title_en"], "titleZh": lesson["title_zh"], "summaryZh": lesson["summary_zh"],
        "periodStart": str(lesson["period"]["start"]), "periodEnd": str(lesson["period"]["end"]),
        "youtubeId": video_id, "durationSec": round(timeline["total_frames"] / timeline["fps"]),
    }
    detail = {
        "id": lesson["id"],
        "dataNoteZh": lesson.get("data_note") or "",
        "segments": [{"t": round(c["t"], 2), "title": c["title"]} for c in chapters],
        "lines": video_unit.parse_srt(video_unit.one(unit, "*_bilingual.srt")),
        "terms": [{"en": t["en"], "zh": t["zh"]} for t in sections["terms"]["terms"]],
        "patterns": patterns_of(sections),
        "briefs": briefs_of(sections),
        "quizzes": quizzes_of(lesson),
        "sources": sources_of(lesson),
    }
    if hit := FORBIDDEN.search(json.dumps([item, detail], ensure_ascii=False)):
        sys.exit(f"✗ 內容出現不可使用的字詞：{hit.group()}")
    return item, detail


def write_poster(unit: Path, out: Path) -> None:
    video = video_unit.one(unit / "output/1080p", "*.mp4")
    r = subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", "4", "-i", str(video), "-frames:v", "1",
                        "-vf", "scale=640:360", "-q:v", "4", str(out)], capture_output=True, text=True)
    if r.returncode or not out.exists():
        sys.exit(f"✗ 縮圖沒有產生：{r.stderr[-300:]}")


def main() -> None:
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("unit", type=Path, nargs="?", help="weekly_brief/weeks/<週>/<主題> 資料夾")
    p.add_argument("--video-id", help="11 碼 YouTube 影片編號")
    p.add_argument("--uploads", type=Path, help="上傳紀錄；不指定時用單元所在 weekly_brief 的 uploads.jsonl")
    p.add_argument("--out-dir", type=Path, default=ROOT, help="輸出根目錄，預設是網站本身")
    p.add_argument("--skip-playable-check", action="store_true", help="不連線確認影片能否播放")
    p.add_argument("--remove", metavar="ID", help="下架一支，例如 2027-W01-law")
    a = p.parse_args()
    if bool(a.unit) == bool(a.remove):
        p.error("請指定單元資料夾，或用 --remove 下架（二選一）")

    index = a.out_dir / "src/data/news.json"
    detail_dir = a.out_dir / "public/news"
    items = json.loads(index.read_text(encoding="utf-8")) if index.exists() else []

    if a.remove:
        if not NEWS_ID.fullmatch(a.remove):
            sys.exit(f"✗ 代號格式不符：{a.remove}")
        if all(n["id"] != a.remove for n in items):
            sys.exit(f"✗ 列表裡沒有 {a.remove}")
        items = [n for n in items if n["id"] != a.remove]
        for ext in ("json", "jpg"):
            (detail_dir / f"{a.remove}.{ext}").unlink(missing_ok=True)
        done = f"✓ 已下架 {a.remove}"
    else:
        unit = a.unit.resolve()
        unit_id = f"{unit.parent.name}-{unit.name}"
        video_id = a.video_id or latest_upload(a.uploads or unit.parents[2] / "uploads.jsonl", unit_id)
        if not re.fullmatch(r"[\w-]{11}", video_id):
            sys.exit(f"✗ YouTube 編號應為 11 碼：{video_id}")
        item, detail = build(unit, video_id)
        if item["id"] != unit_id:
            sys.exit(f"✗ lesson.yaml 的 id {item['id']} 與資料夾 {unit_id} 不符")
        if not a.skip_playable_check:
            check_playable(video_id)
        detail_dir.mkdir(parents=True, exist_ok=True)
        write_poster(unit, detail_dir / f"{unit_id}.jpg")
        (detail_dir / f"{unit_id}.json").write_text(
            json.dumps(detail, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
        items = [n for n in items if n["id"] != unit_id] + [item]
        done = f"✓ {unit_id}「{item['titleZh']}」：{video_id}，{item['durationSec']} 秒，{len(detail['lines'])} 句"

    # 新的週次在前；同一週依主題固定順序
    items.sort(key=lambda n: TOPICS.index(n["topic"]))
    items.sort(key=lambda n: n["week"], reverse=True)
    index.parent.mkdir(parents=True, exist_ok=True)
    index.write_text(json.dumps(items, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"{done}\n  列表共 {len(items)} 支。接著執行：npm run verify:data")


if __name__ == "__main__":
    main()
