# 哪區先轉風向？ / Which District Felt It First?

## 教師手記

在三站中選最早轉風的一站。揭示站名，沿時間軸找出符合規則的一組連續三次觀測。比較第 01 與第 02 段，測試「轉風一定伴隨降溫」這個說法，再用第 02 與第 03 段的相同測站重試。第 04 段提供同時轉風的例子，第 06 段可討論缺測。課堂規則只用作練習，不能推斷天氣系統的成因或預測天氣。

## Data and processing

- Hong Kong Observatory via DATA.GOV.HK. [10-minute mean wind direction and wind speed and maximum gust](https://data.gov.hk/en-data/dataset/hk-hko-rss-latest-ten-minute-wind-info) and [one-minute mean air temperature](https://data.gov.hk/en-data/dataset/hk-hko-rss-latest-one-minute-mean-air-temp). January 2026 [wind archive](https://app.data.gov.hk/v1/historical-archive/get-file?url=https://data.weather.gov.hk/weatherAPI/hko_data/regional-weather/latest_10min_wind.csv&time=20260101) and [temperature archive](https://app.data.gov.hk/v1/historical-archive/get-file?url=https://data.weather.gov.hk/weatherAPI/hko_data/regional-weather/latest_1min_temperature.csv&time=20260101) retrieved 24 December 2026.
- [HKO station information](https://www.hko.gov.hk/en/cis/stn.htm). Retain the 16 exact station-name matches with positions and readings in both files. The set is not every station in Hong Kong. Positions are projected from degrees, minutes, seconds to Hong Kong 1980 Grid and rounded to metres. Markers can be shifted for readability and linked to their anchors.
- From 00:00 on 1 January to 23:50 on 31 January 2026, HKT. Each station has 4,464 ten-minute slots. Join on station **and observation time**, not the archive snapshot time. Where two snapshots contain the same local observation the later snapshot is used. Only on-slot temperatures are included. Missing values stay missing. See observations.deflate, a zlib JSON array of station name, position and rows [direction, km/h, maximum gust km/h, temperature in tenths °C]. Directions 0…7 indicate where the wind comes from, clockwise from north. 8, 9 and 10 denote calm, variable and unavailable.
- The terrain is a shaded relief of the [Lands Department DTM](https://www.landsd.gov.hk/en/spatial-data/open-data/kf_dtm.html) used in DD365 002, sampled every 45 m from 2014–15 surveys. No-data and zero heights share the same background. Elevation and colour are visual aids. Wind arrows point **downwind** at discrete stations. Animated streaks are illustrative and are not an interpolated flow field.
- 原始資料的知識產權由香港特別行政區政府、香港天文台及地政總署保留。DD365 篩選、合併及繪圖。© The Government of the Hong Kong Special Administrative Region. Original data remain the intellectual property of Government, HKO and Lands Department. Keep these credits and the [terms of use](https://data.gov.hk/en/terms-and-conditions) with any redistributed extracts. Source-code licensing does not relicense government data.

## Classroom rule

The first three readings must have fixed compass points and speeds ≥ 5 km/h. At least two must agree. From the next reading onwards, find the earliest triple with each direction at least two sectors away from that reference and at most one sector away from either other direction in the triple. Each speed must reach 5 km/h. No gap, weak wind, calm or variable reading can be bridged. The reported time is the first of the three samples. A lack of confirmation does not exclude a turn between observations. The temperature comparison uses the arithmetic mean at the three reference times and at the three turn times, rounded only after subtraction. This is an exercise rule, not an HKO analysis or prediction. For a classroom comparison only.

