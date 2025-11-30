# Dogtor Stray Frontend (Vue 3 + TS + Vite)

前端靜態實作，覆蓋 sitemap 中的所有頁面與路由，尚未串接後端，資料皆由 `src/data/mock.ts` 提供。

## 開發指令
- 安裝套件：`npm install`
- 本機開發：`npm run dev`
- 建置：`npm run build`

## 主要結構
- `src/router`：所有路由（含 alias 與動態 `:id` 詳情頁）
- `src/pages`：各頁版型（Home、Programs、Packages、Activities、Projects、Podcast、Merchandises、Blog、Creators、Terms/Privacy/...）
- `src/components/common`：Nav、Footer、Hero、卡片、FAQ 等共用元件
- `src/data/mock.ts`：靜態資料；待後端完成後可改由 API 取得
- `src/types/content.ts`：共用型別

## 待接後端
- 課程/方案/商品/文章/專案/Podcast 的真實資料與媒體
- 登入、會員、購買流程、追蹤碼注入
- CMS/Markdown 內容（Terms、Privacy、PositiveDiscipline 等）
