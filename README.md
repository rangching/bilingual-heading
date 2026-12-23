# 海軍軍官學校 × DLIELC ALC Books 1–30 分級軍事英語研習平台

[![Deploy to GitHub Pages](https://github.com/rangching/rocna-alc-academy/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/rangching/rocna-alc-academy/actions/workflows/deploy-pages.yml)

🌐 **線上體驗網址**：[https://rangching.github.io/rocna-alc-academy/](https://rangching.github.io/rocna-alc-academy/)

以**中華民國海軍軍官學校（R.O.C. Naval Academy）**視覺風格打造的分級互動式軍事英語學習平台，忠實對齊美國德州拉克蘭空軍基地（Lackland AFB）DLIELC **American Language Course（ALC）** Level I–V 課綱（Books 1–30），支援 **24 題跨級分級前測**並自動對應 **初級班（B1–12）／儲備班（B13–18）／精進班（B19–30）** 專屬題庫。

---

## 課程與三班題庫規模

| 項目 | 數量 | 說明 |
| :--- | :---: | :--- |
| 總冊數／課數 | **30 冊 × 120 課** | 初級班 B1–12（48 課）＋ 儲備班 B13–18（24 課）＋ 精進班 B19–30（48 課，含 Level V 高分衝刺） |
| 核心句型結構 | **301 組** | 含公式列、肯／否／疑／簡答例句、繁中文法精解與中式英文陷阱提醒 |
| 成篇閱讀課文 | **30 篇（120 題理解）** | 階梯篇幅 120–340 字、重點生字高亮點擊即查與逐段中英切換 |
| ALCPT 聽力專訓 | **150 題** | 雙模式聽力室（練習模式可重播展開逐字稿 ＋ 仿考模式限聽 1 次） |
| 互動文法操練 | **180 題** | 克漏字填空、句子改寫、錯句訂正＋智慧寬鬆批改（支援縮寫等價） |
| 情境對話 | **30 段（240 輪）** | 全 30 冊皆附 Lackland AFB／艦艇／聯合作戰場景雙語對話與連續朗讀 |
| 軍用單字與片語 | **672 詞 / 120 片語組** | 含 191 個海軍特化詞、DLIELC Book of Idioms 慣用語整合、SRS 翻卡與拼寫聽寫 Lab |
| 三班 ALCPT / ECL 題庫 | **390 題** | **初級班 120 題** · **儲備班 90 題** · **精進班 180 題**（涵蓋 Level IV–V 高階慣用語與推論） |
| 分級前測 | **24 題** | 初／儲／精各抽 8 題，班別區間為初級班 `20–40`、儲備班 `35–60`、精進班 `65–79（含以上）`（自動切點預設 `<35` 初級、`35–64` 儲備、`≥65` 精進，支援向上跨級挑戰與 B25–30 高分衝刺） |
| 時態矩陣／海官專區 | **12 列 / 6 組 / 19 階** | 跨冊時態演進表、易混淆對照、國軍／美軍海軍軍階、24 縮寫與 12 艦艇口令 |

---

## 七大核心功能模組

1. **總覽儀表板**：整體修課進度、Level I–V 分冊卡片、單字精通度、錯題數、最近預估 ECL 成績與學員登記狀態。
2. **Book 1–30 課程教材**：左側五階分冊導覽（含 Level V Books 25–30）、核心句型（含純英沉浸開關與單點偷看解析）、成篇閱讀、ALCPT 聽力室、文法操練、情境對話劇場、本冊軍詞與慣用語／隨堂檢核。
3. **跨冊時態矩陣**：Books 1–12 基礎時態演進表，依 Level 與時態類別篩選，每列附例句發音與一鍵跳轉對應課程。
4. **軍用單字卡 SRS 訓練室**：3D 翻轉記憶卡與軍詞檢索表、海軍特化詞篩選與 Leitner 三級熟練度追蹤（自動儲存於 `localStorage`）。
5. **ALCPT / ECL 模擬測驗中心**：支援單冊、班別題庫、Books 1–30 衝刺考與錯題本專攻模式；內建 **換題自動朗讀（`自動朗讀：開/關`）** 與 **盲聽模式（隱藏／顯示題幹逐字稿）**；完賽產出預估 ECL 分數與 4 維度 SVG 弱項雷達圖。
6. **海軍官校專區**：國軍／美軍海軍軍階對照表、高頻縮寫詞典與 12 句艦艇常用英文口令。
7. **教官／校方成效統計後台**（支援 Firebase 雲端同步與互動示範模式）：
   - **班隊／年班總覽**：6 項 KPI、年班比較表與 ECL 分數分布直方圖。
   - **學員明細與落後預警**：篩選搜尋、落後預警標記（ECL 未達標／7 天未活躍／進度不足 25%）、已修課數 `/ 120` 與展開個人歷次測驗。
   - **全校弱項與 Top 15 錯題**：四維度正確率雷達圖與真實題號錯題排行榜。
   - **校方設定與報表匯出**：調整學校名稱、達標門檻與班隊清單（官校／技校），並一鍵匯出學員總表、測驗明細與錯題分析 CSV（Excel UTF-8 BOM）。

全站頂欄並內建：**學員簡單登記（班隊・學號・姓名，免通行碼／免密碼）**、**純英沉浸開關**、**美式語音語速切換（0.8x / 1.0x / 1.2x）**、**全域搜尋（`⌘K` / `Ctrl+K`）**、**資料匯出中心（完整 JSON / Excel UTF-8 BOM CSV / Anki TSV / 進度備份 JSON）**與**深淺色模式切換**。

---

## Firebase 雲端後端設定（選用）

平台未綁定 Firebase 時自動以**本機示範模式**運作（保留完整自學與 18 名示範學員後台預覽）。如需啟用全校真實多學員雲端同步，請參閱 **[docs/FIREBASE_SETUP.md](docs/FIREBASE_SETUP.md)**（約 5 分鐘完成設定）。

---

## 技術架構

- **Frontend**：Vite 8 + React 19 + TypeScript + Tailwind CSS v4 + Lucide Icons
- **Audio**：全站教材朗讀為預先錄製的 AI 合成語音（`public/audio/`，按下播放時才下載）；沒有音檔或載入失敗時退回瀏覽器的 Web Speech API
- **Persistence**：`localStorage` 自動保存進度、SRS 分級、錯題本與測驗紀錄
- **CI/CD**：GitHub Actions 自動執行資料驗證、型別檢查、建置並部署至 GitHub Pages

---

## 本機開發與驗證指令

```bash
# 安裝依賴
npm install

# 啟動本機開發伺服器
npm run dev

# 修改教材後，重新產生首頁用的書目索引（沒更新時 verify:data 會失敗）
npm run build:index

# 補錄配音（需 Voicebox）。只錄新增或讀法有變的段落；第 0 冊＝軍階、縮寫例句、口令與時態對照
~/.manim-env/bin/python scripts/build-audio.py --book $(seq 0 30)

# 用 Whisper 轉回文字比對，列出可能唸錯的段落（錄好的檔案不會更動）
~/.manim-env/bin/python scripts/build-audio.py --book $(seq 0 30) --verify

# 指定段落換一個 seed 重錄（編號取自比對結果）
~/.manim-env/bin/python scripts/build-audio.py --book $(seq 0 30) --redo <編號>

# 驗證 30 冊 × 120 課課程資料完整性
npm run verify:data

# TypeScript 型別檢查
npm run typecheck

# 建置正式版（輸出至 dist/）
npm run build
```

**配音讀法**：縮寫、軍中時刻、人名地名與破音字的唸法都寫在 `scripts/pronunciation.json`，只影響聲音，不影響畫面文字；改完重跑補錄指令，受影響的段落會自動重錄。英文為 Kokoro 的 Heart（主聲音）與 Bella（對話第二人），中文為 Voicebox 的「好女聲」。ALCPT 官方題本不產生音檔。

### 影片課上線（每冊一支）

影片課的入口在該冊影片上線後才會出現。影片先上傳 YouTube 並設為「不公開」或「公開」（私人影片無法嵌入），再執行：

```bash
# 從影片單元資料夾的 *_chapters.json 與 *_bilingual.srt 產生小節與逐字稿，並登記 YouTube 編號
python3 scripts/build-video-unit.py --book 1 --unit <影片單元資料夾> --youtube <影片編號> --duration <片長秒數>
npm run build:index && npm run verify:data

# 下架某一冊影片
python3 scripts/build-video-unit.py --book 1 --unpublish && npm run build:index
```

Book 2 起的影片標題、摘要與 5 題小測驗，由上面的指令從影片單元的 `web/lesson.json` 寫入 `src/data/videoLessons.json`；Book 1 寫在 `src/data/videos.ts`。

---

## 免責聲明

本專案教材架構依據 DLIELC ALC 2nd Edition 公開課綱重新編纂，僅供英語學習與 ECL / ALCPT 備考研習交流使用。
