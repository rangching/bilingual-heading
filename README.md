# 海軍軍官學校 × DLIELC ALC Books 1–24 分級軍事英語研習平台

[![Deploy to GitHub Pages](https://github.com/rangching/rocna-alc-academy/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/rangching/rocna-alc-academy/actions/workflows/deploy-pages.yml)

🌐 **線上體驗網址**：[https://rangching.github.io/rocna-alc-academy/](https://rangching.github.io/rocna-alc-academy/)

以**中華民國海軍軍官學校（R.O.C. Naval Academy）**視覺風格打造的分級互動式軍事英語學習平台，忠實對齊美國德州拉克蘭空軍基地（Lackland AFB）DLIELC **American Language Course（ALC）** Level I–IV 課綱，支援 **24 題跨級分級前測**並自動對應 **初級班（B1–12）／儲備班（B13–18）／精進班（B19–24）** 專屬題庫。

---

## 課程與三班題庫規模

| 項目 | 數量 | 說明 |
| :--- | :---: | :--- |
| 總冊數／課數 | **24 冊 × 96 課** | 初級班 B1–12（48 課）＋ 儲備班 B13–18（24 課）＋ 精進班 B19–24（24 課） |
| 核心句型結構 | **235 組** | 含公式列、肯／否／疑／簡答例句、繁中文法精解與中式英文陷阱提醒 |
| 成篇閱讀課文 | **24 篇（96 題理解）** | 階梯篇幅 120–340 字、重點生字高亮點擊即查與逐段中英切換 |
| ALCPT 聽力專訓 | **120 題** | 雙模式聽力室（練習模式可重播展開逐字稿 ＋ 仿考模式限聽 1 次） |
| 互動文法操練 | **144 題** | 克漏字填空、句子改寫、錯句訂正＋智慧寬鬆批改（支援縮寫等價） |
| 情境對話 | **24 段（192 輪）** | 全 24 冊皆附 Lackland AFB／艦艇／聯合作戰場景雙語對話與連續朗讀 |
| 軍用單字與片語 | **552 詞 / 96 片語組** | 含 159 個海軍特化詞、同義詞與詞族拓展、SRS 翻卡與拼寫聽寫 Lab |
| 三班 ALCPT / ECL 題庫 | **300 題** | **初級班 120 題** · **儲備班 90 題** · **精進班 90 題**（含高階慣用語與推論） |
| 分級前測 | **24 題** | 初／儲／精各抽 8 題，預設 `<65` 初級、`65–79` 儲備、`≥80` 精進（支援向上跨級挑戰） |
| 時態矩陣／海官專區 | **12 列 / 6 組 / 19 階** | 跨冊時態演進表、易混淆對照、國軍／美軍海軍軍階、24 縮寫與 12 艦艇口令 |

---

## 七大核心功能模組

1. **總覽儀表板**：整體修課進度、單字精通度、錯題數、最近預估 ECL 成績與學員登記狀態。
2. **Book 1–12 課程教材**：左側分冊導覽、核心句型（含純英沉浸開關與單點偷看解析）、情境對話劇場、本冊軍詞與隨堂檢核。
3. **跨冊時態矩陣**：依 Level 與時態類別篩選，每列附例句發音與一鍵跳轉對應課程。
4. **軍用單字卡 SRS 訓練室**：3D 翻轉記憶卡與軍詞檢索表、海軍特化詞篩選與 Leitner 三級熟練度追蹤（自動儲存於 `localStorage`）。
5. **ALCPT / ECL 模擬測驗中心**：單冊、Level I、Level II、全範圍 30 題計時衝刺考與錯題本專攻 5 種模式；完賽產出預估 ECL 分數與 4 維度 SVG 弱項雷達圖。
6. **海軍官校專區**：國軍／美軍海軍軍階對照表、高頻縮寫詞典與 12 句艦艇常用英文口令。
7. **教官／校方成效統計後台**（支援 Firebase 雲端同步與互動示範模式）：
   - **班隊／年班總覽**：6 項 KPI、年班比較表與 ECL 分數分布直方圖。
   - **學員明細與落後預警**：篩選搜尋、落後預警標記（ECL 未達標／7 天未活躍／進度不足 25%）與展開個人歷次測驗。
   - **全校弱項與 Top 15 錯題**：四維度正確率雷達圖與真實題號錯題排行榜。
   - **校方設定與報表匯出**：調整學校名稱、達標門檻與班隊清單（官校／技校），並一鍵匯出學員總表、測驗明細與錯題分析 CSV（Excel UTF-8 BOM）。

全站頂欄並內建：**學員簡單登記（班隊・學號・姓名，免通行碼／免密碼）**、**純英沉浸開關**、**美式語音語速切換（0.8x / 1.0x / 1.2x）**、**全域搜尋（`⌘K` / `Ctrl+K`）**、**資料匯出中心（完整 JSON / Excel UTF-8 BOM CSV / Anki TSV / 進度備份 JSON）**與**深淺色模式切換**。

---

## Firebase 雲端後端設定（選用）

平台未綁定 Firebase 時自動以**本機示範模式**運作（保留完整自學與 18 名示範學員後台預覽）。如需啟用全校真實多學員雲端同步，請參閱 **[docs/FIREBASE_SETUP.md](docs/FIREBASE_SETUP.md)**（約 5 分鐘完成設定）。

---

## 技術架構

- **Frontend**：Vite 8 + React 19 + TypeScript + Tailwind CSS v4 + Lucide Icons
- **Audio**：Web Speech API（`en-US` 美式語音朗讀與對話連續播放）
- **Persistence**：`localStorage` 自動保存進度、SRS 分級、錯題本與測驗紀錄
- **CI/CD**：GitHub Actions 自動執行資料驗證、型別檢查、建置並部署至 GitHub Pages

---

## 本機開發與驗證指令

```bash
# 安裝依賴
npm install

# 啟動本機開發伺服器
npm run dev

# 驗證 12 冊課程資料完整性
npm run verify:data

# TypeScript 型別檢查
npm run typecheck

# 建置正式版（輸出至 dist/）
npm run build
```

---

## 免責聲明

本專案教材架構依據 DLIELC ALC 2nd Edition 公開課綱重新編纂，僅供英語學習與 ECL / ALCPT 備考研習交流使用。
