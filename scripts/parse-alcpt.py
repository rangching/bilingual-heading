#!/usr/bin/env python3
"""
parse-alcpt.py — 將本機備份的 ALCPT 歷屆題本 (.doc) 解析成結構化 JSON。

⚠ ALCPT 官方試題僅限本機使用：輸出在 src/private/alcpt/（已加入 .gitignore，禁止 commit）。

用法：
  npm run parse:alcpt
  ALCPT_SRC="/path/to/ALCPT測驗" npm run parse:alcpt

流程：
  1. 以 macOS textutil 將 .doc 轉成 HTML（來源唯讀，不修改）。
  2. 逐段落解析樣式：正確答案以「段落/文字樣式（顏色或粗體）與同題其他三個選項不同」判定，
     不依賴固定 class 名稱。
  3. 以空白段落 / 題號切題；每題取最後 4 段為選項，其餘為題幹。
  4. 與 44-70解答.doc 逐題交叉比對；結果與警告寫入 index.json。
"""
import collections
import html as htmllib
import json
import os
import re
import subprocess
import sys
import tempfile
from html.parser import HTMLParser

SRC = os.environ.get(
    "ALCPT_SRC", "/Volumes/wuruiqingm6/Documents/ALCPT備份/ALCPT測驗"
)
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "src", "private", "alcpt")

# (相對 SRC 的路徑, 該檔依序包含的 Form 清單, 文法段起始題號 B)
# B：n < B 為 listening，n >= B 為 grammar（含短文題則為 reading）
DOCS = [
    ("01-77題本資料/01-10含答案.doc", list(range(1, 11)), 61, "A"),
    ("01-77題本資料/11-20含答案.doc", list(range(11, 21)), 61, "A"),
    ("01-77題本資料/21-30含答案.doc", list(range(21, 31)), 61, "A"),
    ("01-77題本資料/31含答案/31.doc", [31], 61, "A"),
    ("01-77題本資料/ALCPT_31-40完整版.doc", [31, 32, 33, 34, 35, 36, 37, 38, 39, 40], 61, "A"),
    ("ECL 1-70書面版與聲音/ALCPT 41-50完整版.doc", list(range(41, 51)), 67, "A"),
    ("ECL 1-70書面版與聲音/ALCPT 51-60完整版.doc", list(range(51, 61)), 67, "A"),
    ("ECL 1-70書面版與聲音/ALCPT 61-70完整版.doc", list(range(61, 71)), 61, "A"),
]
KEY_DOC = "44-70解答/44-70解答.doc"

# ---------------------------------------------------------------- HTML 載入

def textutil_html(path, tmp):
    base = os.path.join(tmp, str(abs(hash(path))))
    os.makedirs(base, exist_ok=True)
    dst = os.path.join(base, "src.doc")
    if not os.path.exists(dst):
        with open(path, "rb") as f, open(dst, "wb") as g:
            g.write(f.read())
    out = os.path.join(base, "src.html")
    if not os.path.exists(out):
        subprocess.run(["textutil", "-convert", "html", dst], check=True,
                       stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    return out


def textutil_txt(path, tmp):
    base = os.path.join(tmp, "t" + str(abs(hash(path))))
    os.makedirs(base, exist_ok=True)
    dst = os.path.join(base, "src.doc")
    with open(path, "rb") as f, open(dst, "wb") as g:
        g.write(f.read())
    subprocess.run(["textutil", "-convert", "txt", dst], check=True,
                   stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    return open(os.path.join(base, "src.txt"), "rb").read().decode("utf-8", "replace")


def parse_css(raw):
    css = {}
    for m in re.finditer(r"(p|span)\.([\w-]+)\s*\{([^}]*)\}", raw):
        css[(m.group(1), m.group(2))] = m.group(3)
    return css


def emph(c):
    """回傳標示用樣式：非黑色文字色、粗體。（底線不算：底線用於題幹空格/強調字）"""
    s = set()
    mm = re.search(r"(?<![-\w])color:\s*(#\w+)", c)
    if mm and mm.group(1).lower() != "#000000":
        s.add("c" + mm.group(1).lower())
    if re.search(r"font-weight:\s*bold|font:[^;]*\bbold\b", c):
        s.add("b")
    return frozenset(s)


class ParaParser(HTMLParser):
    def __init__(self, css):
        super().__init__(convert_charrefs=True)
        self.css, self.paras, self.cur, self.stack = css, [], None, []

    def handle_starttag(self, tag, a):
        a = dict(a)
        if tag == "p":
            self.cur = {"pc": a.get("class", ""), "chunks": []}
            self.stack = []
        elif tag in ("span", "b", "u", "i") and self.cur is not None:
            c = ""
            if tag == "span":
                c = self.css.get(("span", a.get("class", "")), "")
            elif tag == "b":
                c = "font-weight: bold"
            elif tag == "u":
                c = "text-decoration: underline"
            self.stack.append((tag, c))
        elif tag == "br" and self.cur is not None:
            self.cur["chunks"].append((" ", frozenset(), False))

    def handle_endtag(self, tag):
        if tag == "p" and self.cur is not None:
            self.paras.append(self.cur)
            self.cur = None
        elif tag in ("span", "b", "u", "i") and self.stack:
            for k in range(len(self.stack) - 1, -1, -1):
                if self.stack[k][0] == tag:
                    del self.stack[k]
                    break

    def handle_data(self, d):
        if self.cur is None:
            return
        d = d.replace("\x00", "")
        e = set(emph(self.css.get(("p", self.cur["pc"]), "")))
        u = False
        for _, c in self.stack:
            e |= emph(c)
            if "underline" in c:
                u = True
        self.cur["chunks"].append((d, frozenset(e), u))


def load_paras(html_path):
    raw = open(html_path, "rb").read().decode("utf-8", "replace").replace("\x00", "")
    css = parse_css(raw)
    p = ParaParser(css)
    p.feed(raw[raw.find("<body"):])
    out = []
    for para in p.paras:
        txt, tot, emp, sig, lastblank = "", 0, 0, set(), False
        pe = emph(css.get(("p", para["pc"]), ""))
        for d, e, u in para["chunks"]:
            d = d.replace("\xa0", " ")
            if u and not d.strip() and d != "":  # 底線空白 = 題幹填空
                if not lastblank:
                    txt += " ____ "
                    lastblank = True
                continue
            if d.strip():
                lastblank = False
            txt += d
            st = d.strip()
            if st:
                tot += len(st)
                if e:
                    emp += len(st)
                    sig |= e
        full = set(pe)
        if tot and emp >= tot * 0.5:
            full |= sig
        t = re.sub(r"\s+", " ", txt).strip()
        t = re.sub(r"(____ ?)+", "____ ", t + " ").strip() if "____" in t else t
        out.append((t, frozenset(full)))
    return out

# ---------------------------------------------------------------- 切題

MARK = re.compile(r"^(0\d{2})[A-Za-z]?\.?$|^(\d{2,3})\.(?:\s*\2\.)+\s*$")
HDR = re.compile(r"^(◎|THIS IS THE END|PART\s*\d|END OF|DIRECTIONS)", re.I)
NOISE = re.compile(r"^第\s*PAGE|^ALCPT\s*FORM|^單字區|^\d{20,}$|[\u4e00-\u9fff]")
NUMDOT = re.compile(r"^(\d{1,3})\s*[.．、)]\s*")
NUMSP = re.compile(r"^(\d{1,3})\s+(?=[A-Za-z“\"‘'(])")
OPT = re.compile(r"^[a-dA-D]\s*[.)．]\s+")
DLG = re.compile(r"^[MWFQ]\s*:")


def prep(ps):
    out, k, lastn = [], 0, 0
    while k < len(ps):
        t, e = ps[k]
        m = NUMDOT.match(t)
        if m and not OPT.match(t):
            lastn = int(m.group(1))
        if (re.fullmatch(r"\d{1,3}", t) and not MARK.match(t) and k + 1 < len(ps)
                and ps[k + 1][0]
                and (k == 0 or not ps[k - 1][0] or int(t) == lastn + 1)):
            lastn = int(t)
            out.append((t + ". " + ps[k + 1][0], ps[k + 1][1]))
            k += 2
            continue
        out.append((t, e))
        k += 1
    return out


def markers(ps):
    res = []
    for i, (t, e) in enumerate(ps):
        m = MARK.match(t)
        if not m:
            continue
        nx = ps[i + 1][0] if i + 1 < len(ps) else ""
        nx2 = ps[i + 2][0] if i + 2 < len(ps) else ""
        if (i == 0 or not ps[i - 1][0] or nx.startswith("◎")
                or re.match(r"^1\s*[.．]", nx) or (not nx and re.match(r"^1\s*[.．]", nx2))):
            res.append((i, m.group(1) or m.group(2), t))
    return res


def isnum(g):
    return bool(NUMDOT.match(g[0][0]) and not OPT.match(g[0][0]))


def split_dialogue(g):
    """合併了多題的長群組：在『非對話行 → 對話行(M:/W:)』處切開。"""
    cuts = [0]
    for k in range(1, len(g)):
        if DLG.match(g[k][0]) and not DLG.match(g[k - 1][0]):
            cuts.append(k)
    parts = [g[a:b] for a, b in zip(cuts, cuts[1:] + [len(g)])]
    if len(parts) > 1 and all(len(p) >= 5 for p in parts):
        return parts
    return [g]


def segment_groups(seg):
    gs, cur, lastn = [], [], 0

    def flush():
        nonlocal cur
        if cur:
            gs.append(cur)
        cur = []

    for t, e in seg:
        if not t or NOISE.search(t):
            flush()
            continue
        m2 = NUMSP.match(t)
        if m2 and int(m2.group(1)) == lastn + 1 and cur and not OPT.match(t):
            flush()
        mm = NUMDOT.match(t) or (m2 if m2 and int(m2.group(1)) == lastn + 1 else None)
        if mm and not OPT.match(t):
            lastn = int(mm.group(1))
        if HDR.match(t) and len(t) < 80:
            flush()
            continue
        if NUMDOT.match(t) and not OPT.match(t) and cur:
            flush()
        cur.append((t, e))
    flush()
    # 數字行單獨一段（"61." + 下一行題幹）
    # 已併入同一群組（無空白分隔時）；有空白分隔則在下方合併
    mg = []
    for g in gs:
        if (mg and len(mg[-1]) < 5 and not isnum(g)
                and (len(mg[-1]) + len(g) <= 5
                     or (len(mg[-1]) <= 2 and len(g) >= 5 and len(mg[-1][0][0]) > 100))):
            mg[-1] = mg[-1] + g
        elif mg and len(mg[-1]) == 1 and NUMDOT.match(mg[-1][0][0]) and not NUMDOT.sub("", mg[-1][0][0]).strip():
            mg[-1] = mg[-1] + g
        else:
            mg.append(g)
    gs = []
    for g in mg:
        if not isnum(g) and len(g) % 5 == 0 and len(g) >= 10:
            gs += [g[k:k + 5] for k in range(0, len(g), 5)]
        elif len(g) > 9:
            gs += split_dialogue(g)
        else:
            gs.append(g)
    # 題號重設切 Form
    out, mx, lastprinted = [[]], 0, 0
    for gi, g in enumerate(gs):
        m = NUMDOT.match(g[0][0])
        n = int(m.group(1)) if m else None
        if n == 1 and mx >= 90 and out[-1]:
            out.append([])
            mx, lastprinted = 0, 0
        elif (n is None and mx >= 100 and lastprinted == mx and len(gs) - gi >= 20 and out[-1]):
            out.append([])
            mx, lastprinted = 0, 0
        if n:
            lastprinted = n
        if n:
            mx = max(mx, n)
        out[-1].append(g)
    return out


def split_doc(ps):
    ps = prep(ps)
    mk = markers(ps)
    starts = [0] if (not mk or mk[0][0] > 5) else []
    starts += [m[0] + 1 for m in mk]
    mi = [m[0] for m in mk]
    ends = (mi[1:] + [len(ps)]) if (starts and starts[0] != 0) else (mi + [len(ps)])
    forms = []
    for s, e in zip(starts, ends):
        forms += segment_groups(ps[s:e])
    return forms

# ---------------------------------------------------------------- 組題

def clean_text(s):
    s = re.sub(r"[*＊]+", "", s)  # 去除 Markdown 星號
    s = re.sub(r"\s+", " ", s).strip()
    return s


def build_question(group, section_b, prev_n, warns, formno):
    first = group[0][0]
    printed = None
    m = NUMDOT.match(first)
    if m:
        printed = int(m.group(1))
        first = first[m.end():]
    else:
        m2 = NUMSP.match(first)
        if m2 and int(m2.group(1)) == prev_n + 1:
            printed = int(m2.group(1))
            first = first[m2.end():]
    lines = [(first, group[0][1])] + group[1:]
    lines = [(t, e) for t, e in lines if t]
    if len(lines) < 5:
        return None, printed, "fragment"
    opts = lines[-4:]
    stem_lines = [t for t, _ in lines[:-4]]
    otext = [clean_text(OPT.sub("", t)) for t, _ in opts]
    sigs = [e for _, e in opts]
    marked = [i for i, s in enumerate(sigs) if s]
    ans, why = None, None
    if len(marked) == 1:
        ans = marked[0]
    elif not marked:
        why = "no-answer-mark"
    else:
        c = collections.Counter(sigs)
        uniq = [i for i, s in enumerate(sigs) if c[s] == 1]
        if len(uniq) == 1 and len(c) == 2:
            ans = uniq[0]
        else:
            why = "ambiguous-mark"
    passage = None
    stem_lines = [clean_text(s) for s in stem_lines]
    if (len(stem_lines) >= 2 and len(stem_lines[0]) > 120 and not DLG.match(stem_lines[0])):
        passage = " ".join(stem_lines[:-1])
        stem = stem_lines[-1]
    else:
        stem = " ".join(stem_lines)
    q = {"stem": stem, "options": otext, "answer": ans}
    if passage:
        q["passage"] = passage
    return q, printed, why


def detect_B(groups, default):
    """文法段起始題號：結尾連續『有印題號』區段的起點（需合理），否則用預設。"""
    nums = []
    for g in groups:
        m = NUMDOT.match(g[0][0]) if isnum(g) else None
        nums.append(int(m.group(1)) if m else None)
    k = len(nums)
    while k > 0 and nums[k - 1] is not None:
        k -= 1
    if k < len(nums) and k > 0 and nums[k] is not None and 55 <= nums[k] <= 80:
        return nums[k]
    return default


DLG_ANY = re.compile(r"(^|\s)([MWF]|A|B|Q)\s*:\s")


def dialogue_B(qs):
    """以最後一題『對話式（M:/W:/A:/B:/Q:）』題目的下一題作為文法段起點。"""
    last = 0
    for q in qs:
        if DLG_ANY.search(q["stem"]) or q["stem"].startswith(("M:", "W:")):
            last = max(last, q["n"])
    return last + 1 if last >= 40 else None


def parse_form_groups(groups, B, formno, warnings):
    qs, prev, seen_printed = [], 0, set()
    skipped = []
    for g in groups:
        q, printed, why = build_question(g, B, prev, warnings, formno)
        if q is None:
            skipped.append(g[0][0][:60])
            continue
        n = printed if (printed and printed > prev) else prev + 1
        if printed and printed != n:
            warnings.append(f"Form {formno}: 題號異常（印刷 {printed}，採用 {n}）")
        if why:
            q["_why"] = why
        q["n"] = n
        prev = n
        qs.append(q)
    for s in skipped:
        warnings.append(f"Form {formno}: 來源題目選項不足 4 個或格式殘缺，已排除「{s}」")
    return qs

# ---------------------------------------------------------------- 解答檔

def load_key(tmp):
    txt = textutil_txt(os.path.join(SRC, KEY_DOC), tmp)
    keys = {}
    for m in re.finditer(r"ALCPT\s*(\d+)\s*\r?\n((?:[A-D ]+\r?\n?)+)", txt):
        letters = re.sub(r"[^A-D]", "", m.group(2))
        keys[int(m.group(1))] = letters
    return keys

# ---------------------------------------------------------------- 主程式

def finalize(formno, qs, B, warnings):
    """決定 section、檢查與清理。回傳可輸出的題目。"""
    out = []
    for q in qs:
        n = q["n"]
        sec = "listening" if n < B else "grammar"
        if sec == "grammar" and q.get("passage"):
            sec = "reading"
        q["section"] = sec
    return qs


def main():
    if not os.path.isdir(SRC):
        print(f"找不到來源資料夾：{SRC}\n請掛載磁碟或設定環境變數 ALCPT_SRC。", file=sys.stderr)
        sys.exit(1)
    os.makedirs(OUT, exist_ok=True)
    for f in os.listdir(OUT):
        if re.match(r"form-\d{3}\.json$", f) or f == "index.json":
            os.remove(os.path.join(OUT, f))
    tmp = tempfile.mkdtemp(prefix="alcpt-")
    warnings, forms = [], {}
    keys = load_key(tmp)

    for rel, flist, B, _ in DOCS:
        path = os.path.join(SRC, rel)
        if not os.path.exists(path):
            warnings.append(f"找不到來源檔 {rel}")
            continue
        segs = split_doc(load_paras(textutil_html(path, tmp)))
        if len(segs) != len(flist):
            warnings.append(f"{rel}: 偵測到 {len(segs)} 個 Form，預期 {len(flist)}；請人工檢查")
        for fno, groups in zip(flist, segs):
            if fno is None or fno in forms:
                continue
            w = []
            Br = detect_B(groups, B)
            qs = parse_form_groups(groups, Br, fno, w)
            Bd = dialogue_B(qs)
            ok = lambda x: x is not None and 55 <= x <= 80
            if ok(Bd) and ok(Br) and Br > Bd and not any(Bd <= q["n"] < Br for q in qs):
                Bf = Br
            elif ok(Bd):
                Bf = Bd
            elif ok(Br):
                Bf = Br
            else:
                Bf = B
            if Bf != B or Br != Bf:
                print(f"  [info] Form {fno}: 文法段起點 對話法={Bd} 連號法={Br} 預設={B} → 採用 {Bf}")
            qs = finalize(fno, qs, Bf, w)
            forms[fno] = {"qs": qs, "warn": w, "src": rel}

    # 以 44-70解答 補/驗證
    for fno, rec in sorted(forms.items()):
        qs = rec["qs"]
        key = keys.get(fno)
        cmp = {"checked": 0, "match": 0, "mismatch": [], "filled": []}
        for q in qs:
            why = q.pop("_why", None)
            if key and 1 <= q["n"] <= len(key):
                k = "ABCD".index(key[q["n"] - 1])
                if q["answer"] is None:
                    q["answer"] = k
                    cmp["filled"].append(q["n"])
                else:
                    cmp["checked"] += 1
                    if q["answer"] == k:
                        cmp["match"] += 1
                    else:
                        cmp["mismatch"].append(
                            {"n": q["n"], "doc": "ABCD"[q["answer"]], "key": "ABCD"[k]})
            elif q["answer"] is None:
                rec["warn"].append(f"Form {fno} 第 {q['n']} 題：{why}，無法判定答案，已排除")
        rec["cmp"] = cmp

    # 輸出
    index = {"generatedAt": None, "forms": [], "warnings": list(warnings), "totalQuestions": 0}
    import datetime
    index["generatedAt"] = datetime.datetime.now().isoformat(timespec="seconds")
    for fno, rec in sorted(forms.items()):
        good = [q for q in rec["qs"] if q["answer"] is not None and len(q["options"]) == 4
                and all(q["options"]) and q["stem"]]
        dropped = len(rec["qs"]) - len(good)
        nums = [q["n"] for q in good]
        miss = [n for n in range(1, (max(nums) if nums else 0) + 1) if n not in set(nums)]
        for q in good:
            if len(set(q["options"])) < 4:
                rec["warn"].append(f"Form {fno} 第 {q['n']} 題：來源有重複選項（原稿筆誤，已保留原樣）")
        if fno in (36, 37):
            rec["warn"].append(f"Form {fno}: 來源排版嚴重損毀（Listening 前段多題無分隔），題數/題號可能與原卷不符，請謹慎使用")
        for n in miss:
            rec["warn"].append(f"Form {fno} 缺第 {n} 題（來源缺漏、選項不足或無法判定答案）")
        qlist = []
        for q in good:
            o = {"n": q["n"], "section": q["section"], "stem": q["stem"]}
            if q.get("passage"):
                o["passage"] = q["passage"]
            o["options"] = q["options"]
            o["answer"] = q["answer"]
            qlist.append(o)
        qlist.sort(key=lambda x: x["n"])
        with open(os.path.join(OUT, f"form-{fno:03d}.json"), "w", encoding="utf-8") as f:
            json.dump({"form": fno, "questions": qlist}, f, ensure_ascii=False, indent=1)
        c = collections.Counter(q["section"] for q in qlist)
        cmp = rec["cmp"]
        entry = {
            "form": fno,
            "file": f"form-{fno:03d}.json",
            "source": rec["src"],
            "total": len(qlist),
            "sections": {"listening": c["listening"], "grammar": c["grammar"], "reading": c["reading"]},
            "missingNumbers": miss,
            "droppedQuestions": dropped,
            "answerSource": "doc-style" + ("+key" if cmp["filled"] else ""),
            "crossCheck": ({"checked": cmp["checked"], "match": cmp["match"],
                            "rate": round(cmp["match"] / cmp["checked"], 4) if cmp["checked"] else None,
                            "mismatches": cmp["mismatch"], "filledFromKey": cmp["filled"]}
                           if fno in keys else None),
            "warnings": rec["warn"],
        }
        index["forms"].append(entry)
        index["totalQuestions"] += len(qlist)
    index["unavailable"] = {
        "71-77": "來源僅含 Listening 逐字稿/無完整四選項與答案樣式，未解析。",
        "100題以外": "請見各 Form 的 total / missingNumbers。",
    }
    with open(os.path.join(OUT, "index.json"), "w", encoding="utf-8") as f:
        json.dump(index, f, ensure_ascii=False, indent=1)
    print(f"完成：{len(index['forms'])} 個 Form，共 {index['totalQuestions']} 題 → {OUT}")


if __name__ == "__main__":
    main()
