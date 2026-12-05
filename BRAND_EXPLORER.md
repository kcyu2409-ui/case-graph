# 錢包認親大會！｜原來我花的錢都在攀親戚

## W13 Vibe Coding v2.2 產品規格
一句話規格：讓消費者及新聞記者比較兩個生活品牌，透過附來源的互動關係鏈理解台灣營運公司、關係企業及旗下品牌。

使用者痛點：從新聞及企業官網逐一查找品牌關係，經常需要跨多頁資訊。關係圖降低閱讀負擔，但須保留原始資料及語意限制。

不做清單：不自動推論持股、最終受益人或實際金流；不以加盟、聯名或合作等同所有權；不宣稱全台企業即時股權查詢；不使用外部 API 或金鑰；不蒐集或傳送使用者輸入。

## 資料與來源
2026-12-05 查閱公開官網；24 節點、16 品牌、22 關係。台灣營運不等於全球商標所有權；官方關係企業不等於共同自然人所有或百分之百持股；未找到路徑不代表沒有關係。每條關係附來源與狀態，虛構資料獨立載入。
- [統一超商｜公司介紹、關係企業](https://www.7-11.com.tw/company/esg/aboutus.aspx)：7-ELEVEN、悠旅生活、統一多拿滋、統一生活、二十一世紀、酷聖石冰淇淋、統正開發；企業名以官網展示名稱為準。
- [星巴克台灣｜星禮程使用條款](https://www.starbucks.com.tw/rewards/rewards_privacy.jspx)、[Mister Donut 台灣](https://www.misterdonut.com.tw/)、[COLD STONE 公司聲明](https://www.coldstone.com.tw/news_detail_308.html)、[夢時代關於我們](https://www.dream-mall.com.tw/about/info)。
- [王品｜台灣直營品牌](https://www.wowprime.com/zh-tw/investors-sub-menu/about-wowprime/brand-introduction/taiwan)：頁面更新 2026-07-31；王品集團的石二鍋、西堤、陶板屋、原燒、聚、夏慕尼、青花驕、享鴨、肉次方。

## EVAL v2.2
| 驗證點 | 預期 | 結果 |
|---|---|---|
| 初始統計 | 24 節點、16 品牌、22 關係 | 模擬 DOM 通過 |
| 預設比較 1 | 星巴克至 Mister Donut 4 段 | 通過 |
| 預設比較 2 | 石二鍋至西堤 2 段 | 通過 |
| 預設比較 3 | 康是美至陶板屋在此資料集無路徑，提示不代表無關 | 通過 |
| 自選比較及相同品牌限制 | 任選兩品牌；拒絕同品牌 | 通過 |
| 搜尋、篩選 | 星巴克與直接關係公司、品牌及查核狀態篩選 | 通過 |
| 空白、真實、虛構模式 | 資料分開；狀態清楚 | 通過 |
| 節點及關係維護 | 新增、刪除連動，無連線提示 | 通過 |
| 非法資料 | 拒絕重複 ID、自連結、缺少端點或來源及空標題 | 通過 |
| 來源連結 | HTTPS 及安全 rel；拒絕 javascript | 模擬 DOM 及單獨 Node URL 函式測試 |
| 實際瀏覽器、下載及手機 | 真實 Chromium 及手機 viewport | 已建 Actions 工作流程，結果見 Actions |
| Think Aloud、獨立審計 | 真人與乾淨對話 | 尚未完成 |

27/27 模擬 DOM 驗證通過（非真實瀏覽器）。測試細節、錯誤分析與限制見 [VALIDATION.md](VALIDATION.md)，反思見 [REFLECTION.md](REFLECTION.md)。舊版 TEST.md、EVAL.md 不代表新版結果。

## v2.3 社群互動增量規格（2026-12-06）
首頁先提供五題認親挑戰、隨機配對與最多六個品牌的個人消費圖卡，原探索工作台保留。題目只問資料中是否有已核對路徑，不判定實際共同股權。測驗與個人圖卡使用內建資料；隨機配對使用目前工作區。圖卡下載 PNG，失敗時 SVG 備援，不傳輸姓名或金額。
本版 26 品牌、36 節點、32 關係。新增品牌來源：[王品台灣直營](https://www.wowprime.com/zh-tw/investors-sub-menu/about-wowprime/brand-introduction/taiwan)、[瓦城泰統 Our Brands](https://www.ttfb.com/en)、[台灣就業通六角國際公司介紹](https://job.taiwanjobs.gov.tw/internet/jobwanted/company_desc2.aspx?EMPLOYER_ID=615074)。不宣稱全台即時股權資料庫。
增量 EVAL：五題滿分、防重複計分、重玩歸零、不同品牌隨機配對、六品牌上限、兩組新增品牌路徑。模擬 DOM 32/32 通過（URL 為測試替代物，CI 使用原生 URL），真實瀏覽器與 PNG 下載以本版 Actions 實際結果為準。獨立 AI 審計、真人測試仍待完成。
