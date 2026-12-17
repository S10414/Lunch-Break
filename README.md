# 118巷午餐生存戰

社區組織與社區發展｜第二組　期末實作互動遊戲

- `index.html`：手機遊戲，約 2–3 分鐘
  - 第一輪：一個人闖 118 巷
  - 第二輪：帶著社群資源重來一次（店家小手冊、QR 即時回報、併桌暗號）
  - 留下即時回報和白板留言
  - 看我們的後續行動
- `board.html`：投影用大螢幕，顯示 QR code、即時回報、互動白板便利貼和參與統計，每 3 秒更新一次
- `config.js`：店家名稱、排隊時間、資料庫設定，改店名只要改這裡

## 上線到 GitHub Pages

1. 在 GitHub 新增一個 **public** repo，名稱用 `Lunch-Break`。
2. 點 **Add file → Upload files**，把這個資料夾裡的所有檔案拖進去，再按 **Commit changes**。
3. 到 **Settings → Pages**：
   - Source 選 **Deploy from a branch**
   - Branch 選 `main`，資料夾選 `/ (root)`
   - 按 **Save**
4. 等 1–2 分鐘。網址會是：
   - 遊戲：`https://<你的帳號>.github.io/Lunch-Break/`
   - 大螢幕：`https://<你的帳號>.github.io/Lunch-Break/board.html`

`qr-game.png` 和 `qr-board.png` 是用 `s10414.github.io/Lunch-Break/` 產生的。如果帳號或 repo 名稱不同，要重新產生 QR code。大螢幕上的 QR code 會依它所在的網址自動產生，不受這點影響。

## 報告當天

- **測試資料**：先在電腦打開 `board.html`，滑鼠移到右下角，按「從現在開始計」，之前排練留下的資料就不會顯示。
- **不當留言**：用滑鼠點一下便利貼就能從大螢幕隱藏，只影響這台電腦。
- **沒有網路時**：遊戲仍然可以玩，即時回報會改用示範資料，但留言送不出去。

## 資料

資料存在 Supabase 專案 `ntuchallengers` 的 `lunch118_posts` 資料表：

- 前端只能新增和讀取，不能修改或刪除。
- 不收集任何個人資料，只有每台手機的匿名代號，用來計算參與人數。
- 報告結束後如果要清掉資料，到 Supabase 刪除這張資料表即可。
