# 瀏覽器測試紀錄

Chromium headless／Playwright，桌面 1440px、行動 390px；環境禁止 file:// 和 localhost 導覽，以 set_content 載入同一份 HTML 測試；實際 GitHub Pages 部署尚未驗證。獨立測試腳本執行，並非第二個 AI 的獨立審計。

|項目|結果|補充|
|---|---|---|
|V01 虛構範例|PASS||
|V02 節點與關係 CRUD、連帶刪除|PASS||
|V03 搜尋及兩種篩選|PASS||
|V04 點選及直接關係|PASS||
|V12 最短關係鏈查找及清除|PASS||
|V05 拖曳縮放重置|PASS||
|V06 拒絕三種無效 JSON 並保留資料|PASS||
|V07 JSON 往返|PASS||
|V08 SVG 與 PNG 實際下載驗證|PASS||
|V09 390px 無水平溢出|PASS||
|V11 注入字串純文字|PASS||
|V13 無來源關係拒絕及無路徑提示|PASS||
|V10 無外部請求及 JS 執行錯誤|PASS||

未驗證：Safari、Firefox、實體手機、多使用者、極限資料量及人工無障礙審查。
