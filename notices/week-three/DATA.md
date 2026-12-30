# 香港地圖小建築師 · Map data and rights

## 資料及權利

地圖資料 © 香港特別行政區政府。地政總署、規劃署、運輸署、民政事務總署及原有權利人保留各自資料的知識產權。DD365 選取、投影、簡化和重新繪製供課堂練習的地圖。教學圖例、插畫和題目由本遊戲自製，沒有政府認可或保證。套件的 MIT 授權適用於程式碼，地圖資料另依[資料一線通使用條款](https://data.gov.hk/tc/terms-and-conditions)及各資料集的條款使用。請保留出處。課堂工具的程式庫聲明另見本目錄及 `../dd365-kit/`。

Map data © Government of the Hong Kong Special Administrative Region. The Government, Lands Department, Planning Department, Transport Department, Home Affairs Department and respective rights holders retain their intellectual property rights in the original data. DD365 selected, projected, simplified and redrew these maps for classroom practice. The teaching symbols, drawings and questions were created for the game. No government endorsement or warranty is implied. MIT applies to the code. Reuse of data remains subject to [DATA.GOV.HK terms](https://data.gov.hk/en/terms-and-conditions) and the terms of each dataset. Keep the attribution.

| 來源 · Source | 本課用途 · Use |
|---|---|
| 地政總署 [建築物](https://data.gov.hk/en-data/dataset/hk-landsd-openmap-landsd-building)、[地點搜尋](https://p2static.csdi.gov.hk/csdi-webpage/apidoc/LocationSearchAPI) | 公共建築名稱、輪廓及地標代表點。Lands Department building footprints, names and representative points for public landmarks. |
| 規劃署 [香港土地用途](https://data.gov.hk/en-data/dataset/hk-pland-pland1-land-utilization-in-hong-kong-raster-grid) | 2025 年土地用途柵格衍生的海岸、水域及綠地。Planning Department 2025 raster-derived coastline, water and green areas. |
| 運輸署 [道路網絡（第二代）](https://data.gov.hk/en-data/dataset/hk-td-tis_15-road-network-v2) | 中英文路名及裁切後的道路中心線。Transport Department bilingual road labels and clipped centre lines. |
| 民政事務總署 [十八區](https://www.had.gov.hk/en/18_districts/my_map.htm)、[地區界線 GeoJSON](https://www.had.gov.hk/psi/hong-kong-administrative-boundaries/hksar_18_district_boundary.json) | 逐點核對 72 個位置的行政區歸屬。Home Affairs Department polygons used to check all 72 points. |
| 地政總署 [1:10 000 街道圖圖例](https://www.landsd.gov.hk/doc/en/mapping/paper-map/legend/SM10C_Legend.pdf) | 可用作課堂比較。遊戲有自己的圖例，形狀和顏色另行設計。Official reference for comparison. The game has its own symbols and colours. |
| 教育局 [小學人文科課程架構 4.1.1](https://www.edb.gov.hk/attachment/en/curriculum-development/cross-kla-studies/ph-primary/Primary%20Humanities%20Curriculum%20Framework_Eng.pdf#page=33) | 讀圖例、方向和方格。Primary Humanities map keys, directions and grid squares. |

## 方格、地點與地址 · Squares, locations and addresses

| 情境 | 地圖與格網 | 地址資料 |
|---|---|---|
| 探望留院的家人 · Visit a relative | 天水圍街區圖 0105 · Tin Shui Wai | [醫院管理局 · 天水圍醫院](https://www.ha.org.hk/visitor/ha_hosp_details.asp?Content_ID=235909&Lang=CHIB5)，天壇街 11 號 · 11 Tin Tan Street |
| 報失背包 · Report a lost bag | 西貢市街區圖 0306 · Sai Kung Town | [香港警務處 · 警署及報案室](https://www.police.gov.hk/ppp_tc/contact_us.html?st=headingNine)，普通道 1 號 · [1 Po Tung Road](https://www.police.gov.hk/info/doc/lao_en.pdf) |
| 寄信 · Post a letter | 東涌街區圖 0105 · Tung Chung | 東涌郵政局的代表點來自地政總署地點資料。兩幅圖可以有相同格號。The post office is a different place on a different local map. |

參考教育局[小學人文科課程架構 4.1.1](https://www.edb.gov.hk/attachment/tc/curriculum-development/cross-kla-studies/ph-primary/Primary%20Humanities%20Curriculum%20Framework.pdf#page=58)，讓學生從社區設施讀圖例、方位和格網方格。四位數讀法採用[教育局所載教學示例](https://www.edb.gov.hk/attachment/tc/edu-system/primary-secondary/applicable-to-secondary/moi/support-and-resources/experience-sharing-sessions/read-fair-2012/12-may-2012/presentation/8%20-%20prof%20evelyn%20man.pdf#page=11)的東行線、北行線次序，作為延伸活動。這套課堂格網沒有官方坐標或地址的效力。可參看[西貢警署外觀資料](https://fpf.ccidahk.gov.hk/en/location/detail.php?id=5)。遊戲以程式重新繪製簡化建築，沒有附載第三方相片。

The first two missions use everyday services. The Education Bureau’s Primary Humanities framework covers community facilities, keys, directions and grid squares. Four-figure reading extends that practice using the easting-first convention. Each sheet has an independent local grid. A reference describes one square, a dot marks the mapped building point and the address identifies the premises. Illustrations were drawn for the game. No external photography is bundled.

## 怎樣閱讀 · How to read the maps

- 每幅街區圖有一個起點和三個可建地標。名稱是地圖的中心區域，地圖附近其他地方的地址可以不同。例如高山劇場出現在何文田街區圖上，實際地址在[紅磡高山道](https://www.lcsd.gov.hk/en/kst/contactus.html)。行政區歸屬按代表點核對。
- 地圖上方是北方。全港圖把鄰近的地標組成微縮街區，按旗幟或建築可放大。建築插畫位置經排版，請到街區圖按圓點判斷位置。山林、船隻、球場、街景、飛行工具及燈飾均為本遊戲繪製的插圖。它們不代表實際設施、建築比例、入口、船期或即時情況。
- 十八種圖例只供本遊戲配對。實際的綜合大樓可以有多種用途，遊戲依題目所用的一項配對。以「醫院」比較不同建築的共同用途。圖例參考資料可供教師與其他地圖比較。
- 遊程以真實地標代表點為起訖點，弧線和飛行時間由遊戲設計。號碼牌為免重疊會稍作移動。渡輪載客、火箭發射及其他活動均屬想像。遊戲沒有實際交通、過路或開放資料。請勿用作導航。
- Each neighbourhood map has one reference and three buildable sites. Its name describes its centre. A place in view may have a different postal locality. For example, Ko Shan Theatre appears on the Ho Man Tin map and has an address in Hung Hom.
- North is up. On the city model, illustrations of nearby buildings are arranged in groups. Zoom in and refer to the dots on the local map for positions. Hills, trees, boats, sports grounds, street scenes, aircraft and lights are original illustrations for the game. They do not indicate scale, entrances or current conditions.
- Flights connect representative points. The curves and travel times are imaginary. Number badges may move slightly to keep them legible. Ferry trips, rocket launches and other activities are fictional.
- The eighteen matching symbols belong to this game. A building may serve several purposes. Each clue focuses on one use. Compare the hospitals to practise grouping different buildings by use. The simplified maps give no route, crossing, opening or safety information. Do not use them for navigation.

## 十八區例子 · District examples

地點名稱和經緯度見 [places.json](../../lesson/week-three/data/places.json)。每區的第 1 項是起點，餘下三項可建造。下列連結補充部分本地用途和名稱。完整座標和地圖均隨作品提供，遊戲不會向第三方查詢位置。

Names and coordinates are stored in [places.json](../../lesson/week-three/data/places.json). Each group starts with one reference followed by the three buildable sites. The links below give additional context. The game uses bundled data and makes no location queries.

| 行政區 · District | 街區圖 · Map | 起點 | 可建地標 | 生活例子 · Reference |
|---|---|---|---|---|
| 油尖旺區 · Yau Tsim Mong District | 尖沙咀 · Tsim Sha Tsui | 前九廣鐵路鐘樓 | 香港太空館、天星渡輪碼頭、半島酒店 | [圓頂天幕 · Space Museum](https://hk.space.museum/en/web/spm/shows/3d-show/explore-3d.html) |
| 灣仔區 · Wan Chai District | 銅鑼灣 · Causeway Bay | 維多利亞公園 | 香港中央圖書館、銅鑼灣消防局、聖保祿醫院 | [玩具圖書館 · Toy Library](https://www.hkpl.gov.hk/en/about-us/HKCL/services/toy.html) |
| 沙田區 · Sha Tin District | 沙田 · Sha Tin | 沙田公園 | 香港文化博物館、沙田大會堂、沙田圍站 | [歷史與文化 · Heritage Museum](https://www.heritagemuseum.gov.hk/tc/web/hm/aboutus/themuseum.html) |
| 離島區 · Islands District | 東涌 · Tung Chung | 東涌站 | 東涌郵政局、東涌公共圖書館、東涌消防局暨救護站 | [市政大樓 · Tung Chung Public Library](https://www.lcsd.gov.hk/clpss/en/webApp/PhoneAddress.do) |
| 中西區 · Central and Western District | 中環 · Central | 中環站 | 中環街市、香港大會堂、中區消防局 | [活化建築 · Central Market](https://www.centralmarket.hk/en/revitalization) |
| 九龍城區 · Kowloon City District | 何文田 · Ho Man Tin | 何文田政府合署 | 愛民街市、何文田體育館、高山劇場 | [粵劇 · Ko Shan Theatre](https://www.lcsd.gov.hk/en/kst/kstnw.html) |
| 大埔區 · Tai Po District | 大埔墟 · Tai Po Market | 大埔消防局 | 香港鐵路博物館、大埔文娛中心、大埔體育館 | [舊火車站 · Railway Museum](https://hk.heritage.museum/en/branch_museum/railway.html) |
| 東區 · Eastern District | 柴灣 · Chai Wan | 柴灣公園 | 柴灣站、柴灣郵政局、柴灣消防局 | [港島綫 · Island Line](https://www.mtr.com.hk/en/corporate/operations/detail_network.html) |
| 深水埗區 · Sham Shui Po District | 石硤尾 · Shek Kip Mei | 石硤尾公園 | 石硤尾消防局、賽馬會創意藝術中心、石硤尾站 | [工廠改建 · Creative Arts Centre](https://www.gohk.gov.hk/en/spots/spot_detail.php?spot=Jockey+Club+Creative+Arts+Centre) |
| 荃灣區 · Tsuen Wan District | 荃灣 · Tsuen Wan | 荃灣街市 | 三棟屋博物館、荃灣大會堂、荃灣公共圖書館 | [客家圍屋 · Sam Tung Uk](https://www.icho.hk/en/web/icho/sam_tung_uk_museum.html) |
| 北區 · North District | 上水 · Sheung Shui | 石湖墟郵政局 | 上水消防局、上水站、北區運動場 | [四百米跑道 · North District Sports Ground](https://www.lcsd.gov.hk/clpss/en/webApp/Facility/Details.do?fid=309) |
| 南區 · Southern District | 黃竹坑 · Wong Chuk Hang | 黃竹坑體育館 | 香港仔運動場、葛量洪醫院、海洋公園站 | [南港島綫 · South Island Line](https://www.mtr.com.hk/en/corporate/operations/detail_network.html) |
| 觀塘區 · Kwun Tong District | 九龍灣 · Kowloon Bay | 九龍灣站 | 九龍灣體育館、佐敦谷游泳池、牛頭角公共圖書館 | [嬉水池 · Jordan Valley Swimming Pool](https://www.lcsd.gov.hk/clpss/en/webApp/Swimming.do?dist=loc9) |
| 葵青區 · Kwai Tsing District | 葵芳 · Kwai Fong | 新都會廣場 | 葵青劇院、葵涌運動場、葵芳站 | [黑盒劇場 · Kwai Tsing Theatre](https://www.lcsd.gov.hk/en/ktt/facilities/blackboxtheatre.html) |
| 西貢區 · Sai Kung District | 西貢市 · Sai Kung Town | 西貢政府合署 | 西貢街市、西貢賽馬會大會堂、西貢警署 | [社區會堂 · Sai Kung, SK 2](https://www.had.gov.hk/tc/public_services/community_halls_centres.htm) |
| 黃大仙區 · Wong Tai Sin District | 鑽石山 · Diamond Hill | 中國木結構建築藝術館 | 荷里活廣場、志蓮淨苑、斧山道游泳池 | [志蓮淨苑 · Chi Lin Nunnery](https://www.gohk.gov.hk/en/spots/spot_detail.php?spot=Chi+Lin+Nunnery+%26+Nan+Lian+Garden) |
| 屯門區 · Tuen Mun District | 屯門 · Tuen Mun | 屯門公園 | 屯門站、屯門大會堂、友愛體育館 | [屯馬綫 · Tuen Ma Line](https://www.mtr.com.hk/en/corporate/operations/detail_network.html) |
| 元朗區 · Yuen Long District | 天水圍 · Tin Shui Wai | 天水圍公園 | 天水圍醫院、天水圍體育館、天水圍消防局 | [羽毛球 · Tin Shui Wai Sports Centre](https://www.lcsd.gov.hk/clpss/en/webApp/Facility/Details.do?did=18&fid=195) |

## 街坊和車船 · City life

街區圖以原有 `maps.json` 道路中心線繪畫公共街道路段。`routes.js` 把十三條車程的街道路段與自畫的短接駁車道分開。三間醫院、一間警署、七間消防局和兩間郵局都有自己的車輛。站點、行車方向、速度、服務過程、人物、建築出入口、行人小徑和渡輪航程均為遊戲設計。通往碼頭的木棧道跨越水面。全港圖只以微縮街景表示活動。不能由車程推斷真實路線、服務時間或設施入口。所有人物及車船均以本作的向量圖繪製，沒有採用照片、官方徽章或實時數據。

The public-street portions of the 13 vehicle runs follow the local road polylines in `maps.json`. Each has a separate short illustrated driveway in `routes.js`. Three hospitals, a police station, seven fire stations and two post offices have vehicles. Stops, direction of travel, speed, service activity, people, entrances, paths and sailings are fictional. A wooden gangway crosses the water at the pier. The city map shows activity in miniature. It gives no directions, timetables or entry points. People, props and vehicles are original vector drawings. No photos, official insignia or live data are used.

## 製作與核對 · Data processing

- 香港 1980 方格網採用 EPSG:2326。每個 `x` 和 `y` 分別是東距與北距減去 800,000 米後的整米數。`lng` 和 `lat` 為 WGS 84 座標，記錄至小數後六位。以民政事務總署的界線核對十八區，每個代表點都落在對應的區內。座標的記錄位數不代表測量精度。
- [maps.json](../../lesson/week-three/data/maps.json) 儲存街區底圖、可見路段及按比例定位的小圓點。每幅街區圖寬 840、高 560 個繪圖單位，每格邊長 140。設 `frame = [left, top, m]`，畫面座標為 `[(x-left)/m, (top-y)/m]`，四捨五入至整數。先取左邊直線的東行線號碼（00 至 05），從左向右遞增。再取下方橫線的北行線號碼（03 至 06），從下向上遞增。每組保留兩位。交點是左下角。方格編號只適用於該幅圖。
- 從起點量度八方方位。與扇區邊界相距少於四度或可能混淆的目標不用作單獨方位題。街道題用圖上的目標圓點至指定可見道路中心線的最短直線距離。只採用已核對最接近而且與其他候選有清楚差距的題目。這個距離與實際步行距離不同。
- Source points are local metre offsets in the Hong Kong 1980 Grid, EPSG:2326. Add 800,000 to both coordinates to recover easting and northing. WGS 84 longitude and latitude are rounded to six decimal places for comparison. This precision does not imply survey accuracy.
- Local maps are 840 × 560 drawing units. With each map’s `frame = [left, top, m]`, pixels are rounded from `[(x-left)/m, (top-y)/m]`. Six columns and four rows use 140-unit cells. A local square uses the two-digit easting on its left and the two-digit northing at its base. For a point (u, v) in screen units take floor(u / 140), followed by 3 + floor((560 − v) / 140). Keep leading zeroes. The easting and northing meet at the lower-left corner. Interior boundaries belong to the square on their east or north. All 72 geographic points were checked against administrative boundaries.
- 全港圖把建築代表點投影至 `[(x−2450)/64, (45700−y)/64]`。同一街區內的短程遊覽則用該幅街區圖的投影。
- Citywide flights use `[(x−2450)/64, (45700−y)/64]`. Flights within one neighbourhood use that local sheet’s projection.
- Bearings use eight sectors. Avoid bearings within four degrees of a boundary and nearby ambiguous alternatives. Street clues use minimum straight-line distance to visible centre-line segments. Only clearly separated winners are eligible. These are not walking distances.
- 內置資料由 DD365 已存的公開資料子集裁切，毋須另裝地圖。原始圖層以 SHA-256 首十二位辨識。The shipped data is a cropped subset of the DD365 local public-data archive. Source snapshots are identified by their first twelve SHA-256 digits.

| 圖層 · Layer | 資料指紋 · Snapshot |
|---|---|
| 名稱、地標及建築輪廓 · Names and building outlines | `046802c2539e` |
| 街道 · Roads | `a4d9b2a32929` |
| 岸線及綠地 · Land cover | `ab217ec5ec20` |
| 行政區界核對檔 · Administrative boundaries used for verification | `ab2123b5a48c` |

另核對 [愛民街市英文名稱](https://www.linkreit.com/en/media/news-releases/surplus-food-collection-and-donation-programme-launches-at-link-fresh-markets/)和[銅鑼灣消防局英文名稱](https://tel.directory.gov.hk/0218000060_ENG.html)。Additional English name checks include Oi Man Market and Tung Lo Wan Fire Station.
