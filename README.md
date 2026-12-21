# 海軍軍官學校 × DLIELC ALC Book 1–12 軍事英語研習平台

[![Deploy to GitHub Pages](https://github.com/rangching/rocna-alc-academy/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/rangching/rocna-alc-academy/actions/workflows/deploy-pages.yml)

🌐 **線上體驗網址**：[https://rangching.github.io/rocna-alc-academy/](https://rangching.github.io/rocna-alc-academy/)

以**中華民國海軍軍官學校（R.O.C. Naval Academy）**視覺風格（深海軍藍、徽章金、原創 SVG 錨形校徽）打造的互動式軍事英語學習平台，忠實對齊美國德州拉克蘭空軍基地（Lackland AFB）DLIELC **American Language Course（ALC）2nd Edition** 官方課綱，專為赴美受訓與備戰 **ECL / ALCPT** 的學員與軍官設計。

---

## 課程與資料規模

| 項目 | 數量 | 說明 |
| :--- | :---: | :--- |
| 冊數／課數 | **12 冊 × 48 課** | Level I（Books 1–6）與 Level II（Books 7–12）完整編纂 |
| 核心句型結構 | **103 組** | 含公式列、肯／否／疑／簡答例句、繁中文法精解與中式英文陷阱提醒 |
| 高頻軍用單字 | **312 詞** | 含 IPA 音標、詞性、分類、搭配詞與雙語軍事例句（含 **77 個海軍／艦港特化詞**） |
| 情境對話 | **12 段（96 輪）** | Lackland AFB 與艦艇／基地實戰場景，支援 `en-US` 整段連續語音朗讀 |
| ALCPT / ECL 題庫 | **120 題** | 每冊 10 題，涵蓋 Grammar / Tense / Vocabulary / Context 四維度與雙語詳解 |
| 時態矩陣／易混淆 | **12 列 / 6 組** | 跨冊時態演進總表與 6 組高頻易混淆時態實戰對照 |
| 海官專區參考 | **19 階 / 24 縮寫 / 12 口令** | 國軍／美軍海軍軍階（O-1~O-10、E-1~E-9）、軍事縮寫詞典與艦艇禮儀口令 |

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
