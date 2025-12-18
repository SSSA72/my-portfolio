# 個人作品集網站 (Personal Portfolio)

這是一個使用純前端技術 (HTML5, CSS3, JavaScript) 打造的現代化個人作品集網站。
設計上採用了 **深色模式 (Dark Mode)**、**玻璃擬態 (Glassmorphism)** 與 **微互動動畫**，旨在提供使用者流暢且具質感的瀏覽體驗。

## 🚀 專案特色 (Features)

- **響應式設計 (RWD)**：完美支援桌機、平板與手機介面。
- **現代化 UI/UX**：使用 CSS Variables 管理配色，搭配漸層與模糊特效。
- **捲動動畫**：實作 Intersection Observer API，讓元素在捲動時優雅淡入。
- **互動式導航**：導覽列隨捲動變色，並具備當前區塊高亮功能。

## 🛠️ 技術堆疊 (Tech Stack)

- **HTML5**: 語意化標籤 (Semantic Elements)
- **CSS3**: Flexbox, Grid, Keyframes Animation, Backdrop-filter
- **JavaScript (ES6+)**: DOM Manipulation, Event Listeners

## 📂 檔案結構

```
/website
├── index.html      # 主要頁面結構
├── style.css       # 所有樣式與動畫定義
├── script.js       # 互動邏輯與捲動偵測
└── README.md       # 專案說明文件
```

## 🔧 如何執行與部署

### 本地執行
1. 下載此專案資料夾。
2. 直接使用瀏覽器開啟 `index.html` 即可預覽。
3. 若需完整體驗 (如載入外部字型)，建議在有網路環境下開啟。

### Vercel 部署教學
1. 將專案 Push 到 GitHub Repository。
2. 登入 Vercel 並連結 GitHub 帳號。
3. 選擇此專案 Repository 並點擊 "Deploy"。
4. 等待約 1 分鐘即可獲得正式網址。

## 📝 開發者筆記

- 若要修改個人資訊，請直接編輯 `index.html` 中的文字內容。
- 若要更換配色，請修改 `style.css` 頂部的 `:root` 變數區塊。

---
© 2025 Prepared for Final Project
