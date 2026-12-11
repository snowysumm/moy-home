# Maison de Moy · 莫伊的小家

V0.4 — 手機優先、可安裝的本機生活首頁。

## 開啟
GitHub Pages 設定：Settings → Pages → Source: Deploy from a branch → main / (root) → Save。
部署成功後，以 Pages 網址開啟。iOS Safari「分享 → 加入主畫面」；Android Chrome 可安裝或加入主畫面。
直接開啟 index.html 也能使用主要功能，但離線快取及安裝需要 HTTPS 網站。

## 本版
- 手機式首頁、置中時鐘、通知條、紀念日、照片框、印章小工具、四欄圖示及 Dock
- 獨立房間、觸控尺寸、iOS 輸入字級、安全區域、系統返回導覽
- 對話房間：本機訊息、逐字草稿保存、複製上下文、開啟 ChatGPT、手動貼回回覆
- 待辦、日記、信件匣、書房、心情日曆、寶石收藏、集點卡
- 深淺色切換、JSON 資料備份、PWA 快取與手機圖示
- 思考城堡：每日自編情境與 3/10/20 分鐘練習、推理及修正紀錄
- 生活錨點：日期、分類、完成狀態與期待清單
- 莫伊的信箱：日期封印、手動保存或匯入信件（不會自動寄送；封印並非加密）
- 變漂亮研究室：產品、方法、結果和本機參考相片
- 人生觀測站：每月工作、財務、學習、生活自評
- 小家佈置：四款壁紙配色、季節主題、擺飾與二維家具和地毯預覽
- 長期記憶庫：手動新增、搜尋分類／標籤／內容，連結日記、聊天、書房及其他紀錄
- 沿用原本 localStorage 資料格式，舊版紀錄保留；AI 尚無自動讀寫。

## 隱私與 AI
小家不會自動把任何私人資料傳送到 GitHub 或 AI。資料使用 localStorage，留在同一網域與瀏覽器；應定期備份。瀏覽器或 iOS 清除網站資料可能造成紀錄遺失。

公開 GitHub Pages 只是靜態前端。目前無自動推論。聊天介面不會生成假回覆。使用者可主動複製對話並在 ChatGPT 內提問，再手動匯入回覆。

若要使用 ChatGPT 方案額度取得即時回覆，應採用 OpenAI 官方 Sign in with ChatGPT 的 open-source / self-hosted 授權流程；需本機或自架後端保護 OAuth 憑證，且須經使用者正式同意及支援的方案、模型與請求。公開遠端站點需依官方整合資格確認。禁止把任何 OAuth token、API key 或會話 cookie 放進靜態頁面、瀏覽器儲存或 repo。

官方文件：https://developers.openai.com/siwc/token-sharing-open-source

## 開發檢查
在專案根目錄執行 `node tests/smoke.cjs`，檢查本機資料相容性、新房間、封存信件、記憶搜尋與備份驗證。這組測試不會使用真實私人資料或 AI 額度。
