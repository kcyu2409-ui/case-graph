# 錢包認親大會！｜原來我花的錢都在攀親戚

政大傳播 EMA · W13 Vibe Coding 小工具

[立即操作](https://kcyu2409-ui.github.io/case-graph/)

選兩個熟悉的品牌，探索台灣營運公司、關係企業與旗下品牌，並閱讀每一段關係的公開來源。v2.3 收錄 26 個品牌、36 個節點及 32 條關係；不是完整企業股權資料庫，也不能藉關係鏈推論自然人所有權。

## v2.3 社群挑戰
- 五題品牌認親測驗（每題揭曉依據）、重玩、下載 PNG 成績卡。
- 隨機抽兩個不同品牌，查看關係鏈。
- 選最多六個常消費品牌，按內建公開資料分群，下載 PNG 家族圖卡（不計算金流、不收集個資）。
- 新增王品、瓦城泰統、六角國際的公開品牌資料。

## 使用方式
1. 首頁任選兩個品牌，按「揭曉這兩個品牌的關係」。
2. 點選節點、查找關係鏈，開啟查證來源。
3. 可用虛構練習資料或空白工作區測試編輯功能。
4. 資料僅在頁面記憶體處理；重整前下載 JSON。PNG/SVG 為當前篩選視圖。

## 作業文件
- [產品規格、來源與 EVAL](BRAND_EXPLORER.md)
- [AI 幫我做到／我得自己補（反思初稿）](REFLECTION.md)
- [錯誤分析與獨立審計、真人測試計畫](VALIDATION.md)
- [可重現測試](tests/eval.cjs) · [實際瀏覽器測試腳本](tests/browser.cjs)

## 重現
本專案不需要建置或 API 金鑰，直接開啟 index.html。需 Node.js 22 執行模擬 DOM 測試：`node tests/eval.cjs`。真實瀏覽器測試使用 Playwright：`npm install --no-save --package-lock=false playwright@1.56.1`、`npx playwright install chromium`、`node tests/browser.cjs`。

[GitHub Actions](https://github.com/kcyu2409-ui/case-graph/actions) 可查看部署與自動驗收，綠色 Pages 部署不等於驗收通過。初始版本的 EVAL.md 與 TEST.md 僅屬歷史紀錄。
