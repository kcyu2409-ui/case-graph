# 你的靈魂到底幾歲？｜Soul Age Lab

政大 EMA · W13 Vibe Coding 課堂作品 · 黃宥寧

[開始測驗](https://kcyu2409-ui.github.io/case-graph/)

八個生活情境、六種虛構靈魂角色，依選擇產出象徵性年齡、色彩、故事角色性格與 1080×1350 PNG 分享圖卡。完全在瀏覽器內執行，不必登入，不蒐集、不儲存或上傳測驗答案。

## 作業文件
- [PRD 與 EVAL](SOUL_AGE_SPEC.md)
- [AI 幫我做到／我得自己補（待作者核閱的反思初稿）](REFLECTION.md)
- [測試紀錄、錯誤分析及真人驗收計畫](SOUL_AGE_VALIDATION.md)
- [計分測試](tests/eval.cjs) / [Chromium 瀏覽器測試](tests/browser.cjs)
- [GitHub Actions](https://github.com/kcyu2409-ui/case-graph/actions)

## 使用方式
點擊開始，每題選一個最符合當下心情的答案，可返回修改。完成八題後顯示角色與計分說明、下載 PNG 或複製分享文字；重新探索會清空答案。

## 規則與限制
每題每個選項對應六種虛構角色之一，各一分。最高分角色為結果；平手取最後一次選到的並列最高分角色。年齡、色彩、文字皆為創作設定，不是經驗證的心理量表，不判定成熟度或人格障礙。

## 重現測試
直接開啟 index.html。Node 22：`node tests/eval.cjs`。瀏覽器驗收：`npm install --no-save --package-lock=false playwright@1.56.1`、`npx playwright install chromium`、`node tests/browser.cjs`。以 GitHub Actions 本次版本實際結果為準。

## 前作保留
[錢包認親大會](https://kcyu2409-ui.github.io/case-graph/wallet.html) 原始頁面完整保留，原版本與測試亦保存在 archive-wallet-v2.3 分支。
