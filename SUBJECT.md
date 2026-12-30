# 020　香港地圖小建築師 · Hong Kong Map Builders

課程日期為 2027 年 1 月 20 日。套件以 Hillman 的 [365 App template](https://github.com/evoke-AI-lab/365-app-template/tree/a87e56224376c06cb071f1519522f79638ee5ccd) 為基礎，採用 `game` 課堂類型、第三週共用工作檔及師生工具。註冊識別名稱維持 `wind-shift`。

## 實作與備課

- `lesson/room/main-boot.mjs` 是課堂入口。為保留共用介面，舊路徑 `lesson/week-three/src/wind/main.js` 只負責載入 `../builders/main.js`。所有玩法、插畫、地圖和狀態驗證位於 `lesson/week-three/src/builders/`。
- `model.js` 計算答案、進度和重遊次序。圖上圓點來自香港 1980 方格座標，街道題以可見線段計算。資料範圍和各區例子見[資料說明](notices/week-three/DATA.md)。
- `lib/i18n.ts` 內的 `activity` 包含三項雙語課題與教師帶領建議，`mapWords` 是遊戲字詞。`lib/subject.ts` 保留共用課堂工具的文字。`lesson/walkthrough.json` 每頁有三個可操作的導賞目標。
- `#play` 從尖沙咀海旁的三塊空地開始。`city.js` 負責選址、自由建造、遊程和鏡頭。`world.js`、`districts.js`、`scenery.js`、`city-art.js` 和 `life.js` 分別繪製街區、遠近景、海岸、飛行工具和設施活動。`arcade.js` 和 `crossing.js` 控制球場、三條渡輪水道與靠岸後一次結算。`voyage.js` 計算一至六站遊程，飛行器投影與地點分開處理。`#atlas` 顯示玩家建造的全港模型。`#collection` 可從收藏的地標返回遊戲。
- 固定示例 `?city=demo#atlas` 提供十二座地標和四站遊程。`?city=life#play` 開啟天水圍和西貢各三座地標。中英文入口共用完全相同的設定，所有課堂作答都空白。兩者只在載入時按完整查詢字串和頁碼辨認。作品、坐標、文字及路線不能透過網址匯入。
- `routes.js` 收錄十三條服務車輛路線和五十四條設施小徑。`strolls.js` 收錄同區任意兩座地標的連接路徑。`neighbours.js` 按時間計算車身朝向、停車、候車和接送、渡輪及居民位置。`street-art.js` 繪製人物、道具及車船。`residents.js` 只更新顯示，在分頁隱藏、地圖捲出視窗、開啟對話框或暫停時停止計算。開啟減少動態設定可逐步檢視。匯出街區明信片時按當刻姿勢重新繪製人車，保留原有讀圖圖卡。工作檔儲存建築和活動選擇，不儲存個別腳步、車程時間或暫停狀態。
- 先讓學生自由看街坊活動。可邀請同學描述地標的用途，例如乘客如何上船、讀者帶了甚麼離開圖書館。車輛在街區內沿圖中街道移動，角色活動、接駁車道、小徑和站點均屬遊戲設計。請按圓點找地標，切勿把車道當成實際入口。
- `?challenge=1#play` 和教師派題 `?ddstep=1#play` 至 `?ddstep=3#play` 由天水圍醫院的生活情境開始，先選圖例，再用直線 01 和橫線 05 找到 0105 方格。第二題到西貢，從警署的粉紅圓點逐組讀出 0306。按整個方格建造，亦可用拖放。按「試讀格網」可重做反讀練習。每區最後一座一定要親自讀出或找出方格。
- `#atlas` 和 `#collection` 仍可自由換區、查看圖例及重遊。十八區共用 24 個格號，各幅圖自設原點。方格表示範圍，圓點表示地標位置。讀圖挑戰和收藏冊輸出保留格線、兩位數和地區名。自由建城輸出街區明信片，全港圖輸出包括遊程的全港明信片。
- 工作檔外層為 DD365 v1、編號 `020`，遊戲使用 `HK-Map-Builders/3`。`city` 儲存當前街區、模式、自由建築編號、已建地標中最多六個不同的停靠點、飛行工具、日夜、各設施活動階段、球場得分和已靠岸載客總數。讀取 `HK-Map-Builders/2` 保留全部十八區的題目進度。每區保留輪次、進度、階段、提示、已讀組數和西貢次序。舊建城作品 `HK-Map-Builders/1` 經完整驗證後沿用原本西貢街市、大會堂、警署的次序，不會把收藏重排。新遊戲先到警署，再建其他兩座。舊題材或破損檔案不會取代目前作品。
- 港版入口和獨立模式均沿用範本的 `getUser()` 及身分邊界。課堂在本機運作，無須人工智能。請勿把憑證、密鑰或真實學生資料放到前端。

## Integration and project format

DD365 day 020 uses the Hillman game starter and the shared Week 3 classroom tools. `lesson/room/main-boot.mjs` reaches `lesson/week-three/src/builders/main.js` through the compatibility import at `src/wind/main.js`. The registered slug remains fixed. The classroom data and teaching text are in `lib/i18n.ts`, `lib/subject.ts` and `lesson/walkthrough.json`. The three view codes are `play`, `atlas` and `collection`.

New games open in free build. Play at any local site after building it, sail the ferry or play ball, then select up to six stops for a custom flight on the city map. The fixed `?city=life#play` sample opens six sites in Tin Shui Wai and Sai Kung. The optional `?city=demo#atlas` link is matched literally. It fills twelve free locations and four stops without answering any exercises. Use `?challenge=1#play` or a `ddstep` classroom link on `#play` for the grid activity. The first two optional challenges are a family visit in Tin Shui Wai and a lost bag in Sai Kung. Players match a symbol, find 0105 on a local grid and read 0306 from a real building point. The 54 sites and 18 reference positions stay fixed. Choose any district, read the grid again on a finished site or replay a completed map. Shared album progress is retained.

Every service car, pedestrian and boarding sequence uses the local clock in `residents.js`. Hidden pages, off-screen boards, open desks, dialogs and manual pause suspend updates. Reduced motion offers a single step on populated boards. Street postcards use the paused pose. All 54 local pairs have a path. Invite children to watch a library visitor, ferry passenger or shopper. Use the dot for the facility location. Do not infer an entrance or real journey from the animation.

The DD365 v1 envelope uses day `020`. The game discriminator is `HK-Map-Builders/3`. A validated `city` object records the neighbourhood, free or challenge mode, free sites, up to six distinct built stops, vehicle, time of day, scene choices, total goals and passengers from finished crossings. Loading a version 2 map retains every job in order. A partially read exercise reopens in challenge mode. Each of the 18 jobs stores round, step, phase, hint, number of lines read and the Sai Kung order flag. The album combines those earned places with free sites, counting each place once. Animations, temporary views and steering are local to the current session. Valid `HK-Map-Builders/1` projects load with their original market-first order, including partially completed districts. Older weather files and malformed records are rejected. Routes and work files cannot provide assets, markup or answers. The app does not use AI, request a location or call a map service.

## 建置與驗證 · Build and verify

在本專案目錄使用 Node.js 24 及 pnpm 10.33.0。以獨立模式執行開發或預覽指令。每次切換模式請重新建置。下列入口網址只供測試設定。正式環境的身分驗證仍須由相應的入口處理。

Run in this directory with Node.js 24 and pnpm 10.33.0. Rebuild when switching modes. The example portal URL is for a test build. A functioning portal provides signed requests from the configured issuer.

```sh
pnpm install --frozen-lockfile
pnpm test
pnpm exec vitest run lesson/week-three/src/builders
node scripts/preview.mjs /absolute/output/folder
pnpm build
pnpm start
```

```sh
PORTAL_URL=https://portal.example.invalid pnpm build
PORTAL_URL=https://portal.example.invalid pnpm start
```

獨立模式由 `/` 啟動，入口模式使用 `/wind-shift`，兩者均在相應路徑下提供 `/api/health`。修改課堂源碼後可用 `pnpm lesson` 重新產生輸出，保留 `public/work` 為建置結果。測試課堂時請用虛構回應，實際核對工作檔、回應 PDF 及匯出圖卡。

The standalone base is `/` and the portal base is `/wind-shift`. Both serve `/api/health` below their base. Run `pnpm lesson` after editing the lesson. The generated `public/work` directory is build output. Use synthetic pupil responses to test saving, returning PDFs and exporting map cards.
