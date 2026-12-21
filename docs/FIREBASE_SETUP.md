# 5 分鐘 Firebase 雲端後端綁定指南

完成以下設定後，GitHub Pages 線上版將自動從「本機示範模式」無縫切換為**真實多學員雲端統計模式**：
- 學生輸入「**校方通行碼＋年班／隊別＋學號＋姓名**」（免記密碼，底層自動使用 Firebase Anonymous Auth 靜默驗證）即可同步進度與測驗成績。
- 教官使用 **Email／密碼** 登入「**教官後台**」，即可查閱全校成效、落後預警與一鍵匯出 Excel CSV 報表。

---

## 步驟 1：建立 Firebase 專案與 Web App
1. 前往 [Firebase Console](https://console.firebase.google.com/)，點選「新增專案」（例如 `rocna-alc-academy`），可不啟用 Google Analytics。
2. 專案建立後，在總覽頁點選 **Web（`</>`）** 圖示註冊應用程式，複製畫面顯示的 `firebaseConfig` 六個欄位：
   - `apiKey`
   - `authDomain`
   - `projectId`
   - `storageBucket`
   - `messagingSenderId`
   - `appId`

---

## 步驟 2：啟用 Authentication 登入方式
1. 左側選單 → **Build → Authentication → Sign-in method**。
2. 啟用以下兩個提供者：
   - **Anonymous（匿名）**：供學生免密碼輕量登記使用。
   - **Email/Password（電子郵件／密碼）**：供教官／校方管理員登入後台使用。
3. 切換至 **Settings → Authorized domains**，確認已加入：
   - `localhost`（本機開發）
   - `rangching.github.io`（GitHub Pages 正式網域，**請勿加 `https://` 或路徑**）
4. 切換至 **Users** 分頁，點選「Add user」新增第一位教官帳號（Email 與密碼），記下系統產生的 **User UID**。

---

## 步驟 3：建立 Cloud Firestore 並部署安全規則
1. 左側選單 → **Build → Firestore Database → 建立資料庫**（建議選擇 `asia-east1` 台灣機房）。
2. 於本機專案目錄登入 Firebase CLI 並部署本倉庫已撰寫好的安全規則與索引：

```bash
npx -y firebase-tools@latest login
npx -y firebase-tools@latest use --add   # 選擇剛剛建立的專案
npx -y firebase-tools@latest deploy --only firestore:rules,firestore:indexes
```

---

## 步驟 4：初始化三份校方設定文件
在 **Firestore Database → Data** 中，手動建立以下三個集合文件：

1. **第一位教官白名單**（讓該帳號可讀寫全校成效）
   - 集合：`admins`
   - 文件 ID：`步驟 2 記下的教官 User UID`
   - 欄位：
     - `email` (string)：教官 Email
     - `displayName` (string)：例如 `教官室管理員`
     - `role` (string)：`superadmin`

2. **公開校方設定**
   - 集合：`schoolConfig`
   - 文件 ID：`public`
   - 欄位：
     - `schoolName` (string)：`中華民國海軍軍官學校`
     - `eclPassThreshold` (number)：`70`
     - `cohorts` (array of string)：`["115年班-甲班", "115年班-乙班", "116年班-甲班", "116年班-乙班", "赴美先修專班"]`
     - `updatedAt` (timestamp)：選擇當前時間

3. **機密校方登記通行碼**（**學生端絕對無法讀取此文件**，僅由 Firestore Security Rules 伺服器端核對）
   - 集合：`schoolConfig`
   - 文件 ID：`access`
   - 欄位：
     - `accessCode` (string)：`ROCNA2026`（建議改為貴校自訂通行碼，長度 4–32 碼）
     - `updatedAt` (timestamp)：選擇當前時間

---

## 步驟 5：在 GitHub Secrets 填入 6 個環境變數並重新部署
1. 前往 GitHub Repository → **Settings → Secrets and variables → Actions → New repository secret**。
2. 依序新增以下 6 組 Secret（對應步驟 1 的 `firebaseConfig`）：
   - `VITE_FIREBASE_API_KEY`
   - `VITE_FIREBASE_AUTH_DOMAIN`
   - `VITE_FIREBASE_PROJECT_ID`
   - `VITE_FIREBASE_STORAGE_BUCKET`
   - `VITE_FIREBASE_MESSAGING_SENDER_ID`
   - `VITE_FIREBASE_APP_ID`
3. 前往 **Actions → Deploy to GitHub Pages → Run workflow** 重新執行部署。完成後，線上網站即自動啟用雲端同步與教官登入驗證！

> **提示**：完成綁定後，教官可直接於網頁「教官後台 → 校方設定與報表匯出」分頁隨時修改通行碼、ECL 及格門檻與年班清單。
