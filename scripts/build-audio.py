#!/usr/bin/env python3
"""產生網站配音：英文 Kokoro（Heart／Bella）、中文 Voicebox「好女聲」。

用法（需 ~/.manim-env/bin/python，內含 numpy、OpenCC、pypinyin、mlx_whisper）：
  build-audio.py --book 1            產生 Book 1；已有且讀法沒變的自動跳過，可中斷續跑
  build-audio.py --book 0 2 3 …      多冊（0＝軍階、縮寫、口令、時態對照）；每 5 冊讓出一次錄音槽
  build-audio.py --book 1 --verify   用 Whisper 轉回文字比對，列出不符的項目
  build-audio.py --book 1 --redo ID  重錄指定音檔（中文會換 seed）
  build-audio.py --book 1 --dry      只列出讀法，不產生

輸出 public/audio/<編號>.mp3 與 manifest.json；紀錄在倉庫外的 ../audio_build/log.json。
不含 ALCPT 官方題本。「好女聲」為複製聲線，使用者 2026-12-25 確認可公開用於航向雙語配音。
"""
import argparse, difflib, json, os, re, subprocess, sys, tempfile, time, urllib.request
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public/audio"
LOG = ROOT.parent / "audio_build/log.json"
PRON = json.loads((ROOT / "scripts/pronunciation.json").read_text())
SKILLS = Path.home() / ".claude/skills"
SLOT = SKILLS / "dual-mac-dispatch/scripts/tts_slot.py"
HOST, PORT, SR = "m5", 17596, 24000  # Kokoro 模型只裝在 M5
PROFILES = {"heart": ("EN Heart (Kokoro)", "kokoro", "en"), "bella": ("EN Bella (Kokoro)", "kokoro", "en"),
            "zh": ("好女聲", "qwen", "zh")}

# ---------- 讀法 ----------
ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
TENS = "_ _ twenty thirty forty fifty".split()
TIME_LEAD = r"(?:at|from|to|until|till|by|before|after|between|and|shows|is|since|than)"
UNIT = r"(?!\s*(?:feet|foot|pounds|meters|yards|miles|knots|rpm|psi|tons|gallons|volts|degrees|people|sailors))"


def two(n):
    return ONES[n] if n < 20 else TENS[n // 10] + (f"-{ONES[n % 10]}" if n % 10 else "")


def clock(m):
    h, mi = int(m[1]), int(m[2])
    hour = f"zero {ONES[h]}" if h < 10 else two(h)
    return f"{hour} hundred" if mi == 0 else f"{hour} oh {ONES[mi]}" if mi < 10 else f"{hour} {two(mi)}"


def number_en(s):
    s = re.sub(r"(?i)\b(building|hangar|room|flight) (\d{3,4})\b", lambda m: f"{m[1]} " + " ".join("oh" if d == "0" else ONES[int(d)] for d in m[2]), s)
    s = re.sub(r"\b0\d\d\b", lambda m: " ".join(ONES[int(d)] for d in m[0]), s)  # 航向、方位
    s = re.sub(r"\b(0\d)([0-5]\d)\b", clock, s)
    return re.sub(rf"(?i)(?<=\b)({TIME_LEAD}) ([12]\d)([0-5]\d)\b{UNIT}",
                  lambda m: m[0] if int(m[2]) > 23 else f"{m[1]} " + clock({1: m[2], 2: m[3]}), s)


LETTERS = dict(zip("ABCDEFGHIJKLMNOPQRSTUVWXYZ", "ˈA bˈi sˈi dˈi ˈi ˈɛf ʤˈi ˈAʧ ˈI ʤˈA kˈA ˈɛl ˈɛm ˈɛn ˈO pˈi kjˈu ˈɑɹ ˈɛs tˈi jˈu vˈi dˈʌbᵊlju ˈɛks wˈI zˈi".split()))


def spell(abbr):
    """縮寫逐字母唸的音標：最後一個字母主重音，其餘次重音。"""
    ph = [LETTERS[c] for c in abbr if c.isalpha()]
    return f"[{abbr.replace('.', '')}](/{''.join(p.replace('ˈ', 'ˌ') for p in ph[:-1])}{ph[-1]}/)"


EN_WORDS = {**{a: spell(a) for a in PRON["letters"]}, **PRON["en"]}


def words(s, table):
    """整字取代，一次掃完（取代結果不會再被取代）；全小寫的鍵不分大小寫。"""
    keys = sorted(table, key=len, reverse=True)
    alt = "|".join(f"(?i:{re.escape(k)})" if k.islower() else re.escape(k) for k in keys)
    return re.sub(rf"(?<![A-Za-z])(?:{alt})(?![A-Za-z])", lambda m: table.get(m[0]) or table[m[0].lower()], s)


def say_en(s):
    s = re.sub(r"\s*\([^)]*\)", "", s).replace("’", "'").replace("“", "").replace("”", "").replace('"', "")
    s = re.sub(r"^[\s.—–-]+|[\s—–-]+$", "", s)
    for rx, to in PRON["patterns"]: s = re.sub(rx, to, s)
    s = re.sub(r"\s+([.,?!;])", r"\1", number_en(words(s, EN_WORDS))).strip()
    return s if s[-1] in ".?!" else s + "."


def chunks(t, limit=300):
    """長段落在句號處切開，每段不超過 limit 字元，避免 Kokoro 一次唸太長而截斷。"""
    out = [""]
    for s in re.split(r"(?<=[.?!”\"])\s+(?=[A-Z“\"])", t):
        if out[-1] and len(out[-1]) + len(s) > limit: out.append(s)
        else: out[-1] = f"{out[-1]} {s}".strip()
    return out


def number_zh(m):
    d = m[0]; digits = "零一二三四五六七八九"
    if len(d) >= 3: return "".join(digits[int(c)] for c in d)  # 時刻、大樓與教室編號逐字唸
    n = int(d)
    return digits[n] if n < 10 else ("" if n < 20 else digits[n // 10]) + "十" + (digits[n % 10] if n % 10 else "")


def say_zh(s, raw=False):
    s = re.sub(r"（[^）]*）|\([^)]*\)", "", s).replace("／", "、").replace("；", "，")
    s = re.sub(r"[《》]", "", re.sub(r"(?<=.)…+", "，", re.sub(r"^…+", "", s)))
    s = re.sub(r"\s*(\d+)\s*", lambda m: re.sub(r"\d+", number_zh, m[1]), s)
    s = (s if raw else words(s, PRON["zh"])).strip()
    return s if s[-1] in "。？！" else s + "。"


CARRIER = "Repeat after me. ‖"  # 單字太短時 Kokoro 會唸得含糊：先唸一句引導，再從最長的停頓處切掉「‖」之前


def after_pause(x):
    n = 240; env = np.sqrt(np.mean(x[: len(x) // n * n].reshape(-1, n) ** 2, axis=1) + 1e-12); on = np.flatnonzero(env > env.max() * 0.012)
    k = int(np.argmax(np.diff(on))); gap = int(on[k + 1] - on[k])
    if gap < 12 or on[-1] - on[k + 1] < 20: raise ValueError(f"引導句後面找不到停頓（{gap * 10} 毫秒）")
    return x[(int(on[k + 1]) - min(gap // 2, 6)) * n:]


def segments(it):
    """一段文字 → [(角色, 唸法)]。「／」隔開的範例分句唸；題幹的 A:／B: 換聲音，不唸標籤。"""
    text, role = it["text"], it["role"]
    if text in PRON["overrides"]: return [(role, PRON["overrides"][text])]
    if role == "zh": return [("zh", say_zh(text))]
    if text in PRON["carrier"]: return [(role, CARRIER + say_en(text))]
    text = re.sub(r"\s*\([^)]*\)", "", text)
    if it["kind"] == "題幹":
        parts = re.split(r"(?:^|(?<=\s))([A-Z][A-Za-z.]*(?: [A-Z][A-Za-z.]*)?):\s+", text)
        turns = [("", parts[0])] + list(zip(parts[1::2], parts[2::2]))
        # 「… — …」後半是另一個人的回答或旁白提問，換聲音
        turns = [(n if i == 0 else f"{n}→", p) for n, t in turns for i, p in enumerate(re.split(r"\s—(?:\s|$)", t)) if p.strip()]
        if len(turns) >= 2:
            who = list(dict.fromkeys(n for n, _ in turns))
            return [("bella" if who.index(n) % 2 else "heart", say_en(c)) for n, t in turns for c in chunks(t)]
    return [(role, say_en(c)) for t in re.split(r" / | = ", text) for c in chunks(t)]


# ---------- 聲音 ----------
def decode(path):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(path), "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], check=True, capture_output=True).stdout
    return np.frombuffer(raw, np.float32).copy()


def polish(x):
    """去頭尾靜音、統一音量（有聲部分 RMS −20 dBFS，峰值不超過 −1.5 dBFS）。"""
    n = 240; env = np.sqrt(np.mean(x[: len(x) // n * n].reshape(-1, n) ** 2, axis=1) + 1e-12)
    on = np.flatnonzero(env > max(env.max() * 0.012, 1e-4))
    if not len(on): raise ValueError("整段無聲")
    x = x[max(0, on[0] * n - 480): (on[-1] + 1) * n + 1200]
    act = env[env > env.max() * 0.1]; gain = 0.1 / np.sqrt(np.mean(act ** 2))
    x = x * min(gain, 0.84 / np.abs(x).max()); f = 120
    x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f)
    return x


def encode(parts, dst):
    gap = np.zeros(int(SR * 0.42), np.float32); buf = [np.zeros(int(SR * 0.05), np.float32)]
    for i, p in enumerate(parts): buf += ([gap] if i else []) + [p]
    x = np.concatenate(buf + [np.zeros(int(SR * 0.1), np.float32)]).astype(np.float32)
    tmp = dst.with_suffix(".part.mp3")
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-c:a", "libmp3lame", "-b:a", "32k", "-write_xing", "0", "-map_metadata", "-1", str(tmp)], input=x.tobytes(), check=True)
    tmp.replace(dst); return round(len(x) / SR, 2)


class Voicebox:
    def __enter__(self):
        self.dir = Path(tempfile.mkdtemp(prefix="alc-audio-"))
        r = subprocess.run([sys.executable, str(SLOT), "acquire", "--dir", str(self.dir), "--label", "ALC-website-audio", "--pid", str(os.getpid()), "--order", HOST], capture_output=True, text=True)
        if r.returncode or HOST not in r.stdout: sys.exit(f"{HOST} 目前沒有空槽：{r.stdout}{r.stderr}")
        self.tun = subprocess.Popen(["ssh", "-N", "-o", "BatchMode=yes", "-o", "ExitOnForwardFailure=yes", "-L", f"{PORT}:127.0.0.1:17493", HOST])
        time.sleep(3)
        have = {p["name"].strip(): p["id"] for p in self.call("/profiles")}
        self.ids = {role: have[n] for role, (n, _, _) in PROFILES.items()}
        sys.path.insert(0, str(SKILLS / "manim-video-postproduction/scripts"))
        import voicebox_tts as V
        rules = V.load_rules(None, tw=True); self.zh = lambda t: V.spoken({"text_zh": t}, rules, "simp")
        return self

    def __exit__(self, *_):
        self.tun.terminate(); subprocess.run([sys.executable, str(SLOT), "release", HOST], capture_output=True)

    def call(self, path, body=None, raw=False, method=None):
        r = urllib.request.Request(f"http://127.0.0.1:{PORT}{path}", method=method, headers={"Content-Type": "application/json"},
                                   data=json.dumps(body).encode() if body is not None else None)
        with urllib.request.urlopen(r, timeout=60) as f: d = f.read()
        return d if raw else json.loads(d or b"null")

    def speak(self, role, say, seed):
        _, engine, lang = PROFILES[role]
        g = self.call("/generate", {"profile_id": self.ids[role], "text": self.zh(say.replace("‖", "")) if role == "zh" else say.replace("‖", ""), "language": lang, "seed": seed, "engine": engine})["id"]
        t0 = time.time()
        while (h := self.call(f"/history/{g}")).get("status") not in ("completed", "failed"):
            if time.time() - t0 > 180: raise TimeoutError(say)
            time.sleep(0.2)
        if h["status"] == "failed": raise RuntimeError(f"{say}：{h.get('error')}")
        f = self.dir / "clip.wav"; f.write_bytes(self.call(f"/audio/{g}", raw=True))
        self.call(f"/history/{g}", method="DELETE")  # 只刪自己剛產生的這一筆，避免塞滿 Voicebox 紀錄
        x = decode(f)
        return polish(after_pause(x) if "‖" in say else x)


# ---------- 比對 ----------
def norm_en(s):
    s = re.sub(r"\b([01]\d|2[0-4])([0-5]\d)\b", clock, number_en(s.replace("’", "'"))).lower()
    s = re.sub(r"\d+", lambda m: " ".join(ONES[int(c)] for c in m[0]) if len(m[0]) > 2 else two(int(m[0])) if int(m[0]) < 60 else m[0], s)
    return re.sub(r"[^a-z0-9]", "", s)


def same_sound(a, b):
    """中文同音字視為相符；前後鼻音（-n／-ng）Whisper 常混淆，不列入差異。"""
    from pypinyin import Style, lazy_pinyin
    f = lambda s: [re.sub(r"ng(?=\d|$)", "n", p) for p in lazy_pinyin(s, style=Style.TONE3, neutral_tone_with_five=True)]
    return f(a.replace("两", "二")) == f(b.replace("两", "二"))


def verify(items, log):
    """比對結果另存 verify.json（不寫 log.json，可以邊錄邊比對）；讀法與 seed 沒變的不重跑。"""
    import mlx_whisper
    from opencc import OpenCC
    t2s = OpenCC("t2s").convert; bad = []; vf = LOG.parent / "verify.json"
    seen = json.loads(vf.read_text()) if vf.exists() else {}
    for k, it in enumerate(items, 1):
        if it["id"] not in log: continue
        src = [log[it["id"]]["say"], log[it["id"]]["seed"]]; rec = seen.setdefault(it["id"], {})
        if rec.get("src") == src:
            if rec["score"] < 0.97: bad.append((rec["score"], it["id"], it["kind"], rec["plain"], rec["whisper"]))
            continue
        say = " ".join(t.split("‖")[-1] for _, t in segments(it)); zh = it["role"] == "zh"
        got = mlx_whisper.transcribe(str(OUT / f"{it['id']}.mp3"), path_or_hf_repo="mlx-community/whisper-large-v3-turbo", language="zh" if zh else "en")["text"].strip()
        plain = say_zh(it["text"], raw=True) if zh else re.sub(r"\[([^\]]+)\]\([^)]*\)", r"\1", say)
        n = (lambda s: re.sub(r"[^\w]", "", re.sub(r"\d+", number_zh, t2s(s)))) if zh else norm_en
        rec["whisper"], rec["score"] = got, round(difflib.SequenceMatcher(None, n(plain), n(got), autojunk=False).ratio(), 3)
        if zh and same_sound(n(plain), n(got)): rec["score"] = 1.0
        rec.update(src=src, plain=plain)
        if rec["score"] < 0.97: bad.append((rec["score"], it["id"], it["kind"], plain, got))
        if k % 100 == 0: vf.write_text(json.dumps(seen, ensure_ascii=False, indent=1))
    vf.write_text(json.dumps(seen, ensure_ascii=False, indent=1))
    print(f"比對 {len(items)} 段，完全或幾乎相符 {len(items) - len(bad)}，需檢查 {len(bad)}")
    for b in sorted(bad): print(*b, sep=" | ")


def main():
    ap = argparse.ArgumentParser(); ap.add_argument("--book", type=int, nargs="+", required=True)
    ap.add_argument("--verify", action="store_true"); ap.add_argument("--dry", action="store_true"); ap.add_argument("--redo", nargs="*", default=[])
    a = ap.parse_args(); items = {}
    for b in a.book:
        r = subprocess.run(["npx", "tsx", "scripts/audio-texts.ts", str(b)], cwd=ROOT, check=True, capture_output=True, text=True)
        for x in json.loads(r.stdout): items.setdefault(x["id"], {**x, "book": b})
    if a.dry:
        for it in items.values(): print(it["kind"], "|", " ‖ ".join(f"{r}: {t}" for r, t in segments(it)))
        return
    OUT.mkdir(parents=True, exist_ok=True); LOG.parent.mkdir(exist_ok=True); log = json.loads(LOG.read_text()) if LOG.exists() else {}
    save = lambda: LOG.write_text(json.dumps(log, ensure_ascii=False, indent=1))
    todo = [it for it in items.values() if it["id"] in a.redo or not (OUT / f"{it['id']}.mp3").exists() or log.get(it["id"], {}).get("say") != [list(s) for s in segments(it)]]
    if a.verify and not a.redo: todo = []
    groups = [[it for it in todo if it["book"] in a.book[k:k + 5]] for k in range(0, len(a.book), 5)]
    failed, done, t0 = [], 0, time.time()
    for k, group in enumerate(g for g in groups if g):
        if k: time.sleep(60)  # 讓出錄音槽，其他排隊中的工作可先錄
        with Voicebox() as vb:
            print(f"第 {k + 1} 組 {len(group)} 段，取得 {HOST}（{time.strftime('%H:%M')}）", flush=True)
            for it in group:
                seed = log.get(it["id"], {}).get("seed", 41) + 1; segs = segments(it); done += 1
                for attempt in range(3):
                    try:
                        dur = encode([vb.speak(r, t, seed + attempt) for r, t in segs], OUT / f"{it['id']}.mp3")
                        log[it["id"]] = {"kind": it["kind"], "text": it["text"], "say": [list(s) for s in segs], "seed": seed + attempt, "dur": dur}
                        break
                    except Exception as e:
                        print(f"重試 {it['id']}：{e}", flush=True); time.sleep(5)
                else: failed.append(it["id"])
                if len(failed) >= 10: save(); sys.exit("失敗過多，先停下來檢查")
                if done % 100 == 0: save(); print(f"{done}/{len(todo)}，{time.time() - t0:.0f} 秒", flush=True)
        save()
    if failed: print("失敗：", *failed)
    if a.verify: verify([items[i] for i in (a.redo or items)], log)
    ids = sorted(p.stem for p in OUT.glob("*.mp3") if ".part" not in p.name); roles = {r: [i.split("-")[1] for i in ids if i.startswith(r + "-")] for r in PROFILES}
    (OUT / "manifest.json").write_text(json.dumps(roles, separators=(",", ":")))
    print(f"音檔 {len(ids)} 個，{sum(p.stat().st_size for p in OUT.glob('*.mp3')) / 1e6:.2f} MB；缺 {sum(not (OUT / f'{i}.mp3').exists() for i in items)} 個")


if __name__ == "__main__": main()
