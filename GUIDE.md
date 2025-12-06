好的，這是一個完整且遵循 Markdown 格式的《Tiramisu Map Project Development Guide》，您可以直接將其存為 README.md 或 DEVELOPMENT_GUIDE.md 放在您的專案根目錄中。

📜 Tiramisu Map Project Development Guide
1. 🚀 專案概述 (Project Overview)
本專案目標是建立一個 Full-Stack 應用程式，讓使用者能夠在地圖上查看方圓指定公里的提拉米蘇店家，並根據客製化分類進行篩選，同時提供「我的最愛」功能。

1.1 技術棧概覽

區塊	技術棧	容器化/部署	核心概念
前端 (Client)	React.js, Material UI (MUI)	Docker, Zeabur	響應式佈局 (Grid, sx prop)
後端 (Server)	Strapi (Node.js CMS/API)	Docker, Zeabur	內容類型定義、RESTful API
資料庫 (DB)	PostgreSQL	Docker Compose / Zeabur Service	關聯式數據儲存
地圖服務	Google Maps Platform	API Key 管理	地理定位、標記渲染
DevOps/CI	Docker Compose, GitHub Actions	自動化部署	環境一致性、CI/CD
2. 🎯 開發階段與目標清單 (Milestones & To-Do)
Phase 1: 基礎架構與環境建置

狀態	項目	說明/驗收標準
[ ]	本地環境建置	成功使用 docker-compose up 啟動前端、後端、DB 三個服務。
[ ]	Strapi 核心內容類型	定義 Store (含 lat, lng), Category，並設定 Store 與內建 User 的多對多關係。
[ ]	MUI 主題設定	在 React 中定義客製化主題 (顏色、間距)，並套用 <ThemeProvider>。
[ ]	API Key 管理	獲取 Google Maps API Key 並透過環境變數安全注入前端。
[ ]	地理定位實作	成功使用瀏覽器 API 獲取使用者的當前座標 (lat, lng)。
Phase 2: 核心功能實作與介面

狀態	項目	說明/驗收標準
[ ]	Haversine 距離計算	實作或引入函式庫，計算使用者與店家的球面距離，並篩選指定公里內的店家。
[ ]	地圖渲染與標記	使用 @react-google-maps/api 或類似套件，以使用者位置為中心渲染地圖，並標記 Strapi 數據。
[ ]	響應式佈局 (MUI Grid)	使用 Grid 組件實現桌面版 (地圖 + 側邊欄) 與手機版 (全寬列表) 的佈局切換。
[ ]	分類篩選功能	實作 UI 複選框，將所選 Category 作為查詢參數 (例如 filters[categories][name][$in]) 傳給 Strapi API。
[ ]	JWT 認證整合	實作登入/註冊流程，並將 JWT Token 儲存於 Local Storage，用於私有 API 請求。
Phase 3: 使用者功能與 DevOps 實踐

狀態	項目	說明/驗收標準
[ ]	「我的最愛」功能	實作前端按鈕和後端 API 邏輯，允許使用者新增/移除店家到收藏清單。
[ ]	健康檢查端點	在 Strapi 中建立 /health 端點，用於監控應用程式和資料庫連線狀態。
[ ]	GitHub Actions CI/CD	撰寫 .github/workflows 文件，實現在 push 後自動執行建置與程式碼檢查。
[ ]	Zeabur 部署	成功將前後端 Docker 容器與 PostgreSQL 服務部署至 Zeabur 生產環境。
3. ⚙️ 開發規範與風格指南 (Development Guidelines)
3.1 前端 (React / MUI) 規範

樣式管理：

優先使用 MUI 的 sx Prop 進行組件級別的樣式定義和響應式調整。

避免內聯樣式。複雜的組件客製化請使用 MUI 的 styled() utility。

CSS Modules 僅限於 Google Maps Marker/InfoWindow 等客製化元素。

響應式設計：

佈局一律使用 <Grid container> 搭配 xs, md, lg 屬性進行控制。

需要切換組件樹時，使用 useMediaQuery(theme.breakpoints.down('sm')) 進行判斷。

命名規範：

組件：PascalCase (TiramisuList.jsx)。

客製化 Hooks：use 前綴 (useStoreFilter.js)。

3.2 後端 (Strapi) 規範

內容類型：

欄位名稱應使用 camelCase。

地理座標：必須使用獨立的 Latitude (Decimal) 和 Longitude (Decimal) 欄位。

API 權限：

Store Find/FindOne 權限：設為 Public。

Store Update (我的最愛) 權限：設為 Authenticated。

查詢參數： 鼓勵利用 Strapi 強大的 filters 參數進行複雜查詢。

4. 🐳 DevOps 實踐與環境設定 (DevOps and Setup)
4.1 環境變數管理 (Configuration Management)

所有敏感配置必須透過環境變數管理，嚴禁硬編碼。

配置方式： 本地使用 .env 文件，部署至 Zeabur 時使用其環境變數管理系統。

4.2 Docker Compose 結構

根目錄下的 docker-compose.yml 必須包含三個服務 (db, strapi, frontend) 以確保本地環境一致性。

YAML
version: '3.8'

services:
  # ... db (PostgreSQL) configuration ...
  # ... strapi (Backend) configuration ...
  # ... frontend (React) configuration ...
4.3 CI/CD 流程

使用 GitHub Actions 實現持續整合。

主要工作流應包括：程式碼 Linting、測試執行、建置 Docker 映像檔。

📝 給 AI IDE (Cursor, 等) 的指令/備註
當協助開發此專案時，請遵循以下原則：

技術優先級： 優先建議使用 MUI 組件 (例如 Box, Grid, Stack, Button)，而不是原生 HTML 元素。

響應式建議： 提醒開發者在處理佈局時使用 Grid 或在樣式中使用 sx prop` 的物件/陣列語法來定義響應式。

地理空間： 在處理篩選邏輯時，提醒需要實作 Haversine 距離計算。

認證： 所有涉及使用者資料（如收藏）的 API 請求，必須確保包含 JWT 授權頭。