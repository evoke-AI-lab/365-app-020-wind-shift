// Every string the app shows, in both languages. Add a key to both; TypeScript reports one that is missing.

export type Locale = 'zh-HK' | 'en'

const zhHK = {
  back: '返回 {brand}',
  loading: '正在準備課堂材料…',
  needsJs: '請啟用 JavaScript，再重新載入。',
  loadFailed: '課堂材料未能載入。請檢查連線或重新由入口網站開啟。',
  retry: '重新載入',
  starter: '這是開發範本。請先完成實際活動及測試，再加入課堂目錄。',
  credit: 'AI 額度 剩 {percent}%',
  source: '在 GitHub 查看原始碼',
  newTab: '（在新分頁開啟）',
  promptLabel: '想問 AI 甚麼？',
  send: '傳送',
  stop: '停止',
  answer: '回應',
  creditExhausted: '免費額度已用完',
  copyApp: '你可以在 GitHub 複製這個 App，用自己的 AI 服務（網址、金鑰和模型）執行。',
  aiPaused: 'AI 暫時停用',
  aiPausedWhy: '本網站這個月的免費 AI 預算已經用完，下個月會恢復。',
  rateLimited: '太頻密，請稍後再試',
  usageUnavailable: '用量服務暫時未能使用，請稍後再試。',
  accountInactive: '這個帳戶已停用。',
  reload: '登入已過期，請重新載入頁面。',
  invalidPrompt: '請輸入 1 至 4000 字。',
  error: '出現問題，請再試一次。',
  openFrom: '請由 {brand} 進入',
  openLink: '前往 {brand} 打開這個 App',
  notConfigured: '這個 App 尚未完成設定',
}

export type Key = keyof typeof zhHK

const en: Record<Key, string> = {
  back: 'Back to {brand}',
  loading: 'Preparing the activity…',
  needsJs: 'Enable JavaScript and reload the page.',
  loadFailed: 'Could not load the activity. Check the connection or reopen it from the portal.',
  retry: 'Reload',
  starter: 'Development starter. Complete and test the activity before adding it to a class catalogue.',
  credit: 'AI credit {percent}% left',
  source: 'View the source on GitHub',
  newTab: ' (opens in a new tab)',
  promptLabel: 'What would you like to ask the AI?',
  send: 'Send',
  stop: 'Stop',
  answer: 'Answer',
  creditExhausted: 'Your free AI credit is used up',
  copyApp: 'You can copy this app from GitHub and run it with your own AI service (its address, key and model).',
  aiPaused: 'AI is paused for now',
  aiPausedWhy: 'This site\'s free AI budget for this month is used up; it comes back next month.',
  rateLimited: 'Too many requests. Please try again shortly.',
  usageUnavailable: 'The usage service is not available at the moment. Please try again shortly.',
  accountInactive: 'This account is not active.',
  reload: 'Your session has expired. Please reload the page.',
  invalidPrompt: 'Please type between 1 and 4000 characters.',
  error: 'Something went wrong. Please try again.',
  openFrom: 'Please open this app from {brand}',
  openLink: 'Open this app from {brand}',
  notConfigured: 'This app is not set up yet',
}

const messages: Record<Locale, Record<Key, string>> = { 'zh-HK': zhHK, en }

/**
 * The first language in an Accept-Language header (browsers list them by preference) that the app knows, else Chinese.
 * Cantonese, which has a tag of its own (`yue`), is Chinese here.
 */
export function localeFrom(acceptLanguage: string | null): Locale {
  const known = (acceptLanguage ?? '').split(',').map((s) => /^\s*(zh|yue|en)\s*(?:[-;]|$)/i.exec(s)?.[1].toLowerCase())
  return known.find(Boolean) === 'en' ? 'en' : 'zh-HK'
}

/** The text for `key` in `locale`, with `{name}` placeholders filled from `values`. */
export function t(locale: Locale, key: Key, values: Record<string, string> = {}): string {
  return messages[locale][key].replace(/\{(\w+)\}/g, (m, name: string) => values[name] ?? m)
}

// Classroom interface. Question data is in the activity folder.
export const classroomTexts: Record<string,Record<Locale,string>> = {
  "k66e559ab12b0": {
    "zh-HK": "關閉",
    "en": "Close"
  },
  "kdbf2f1a0fb32": {
    "zh-HK": "已建立工作檔，可在本作品重新開啟。",
    "en": "Open the saved file here to resume."
  },
  "k5902114c52bf": {
    "zh-HK": "載入工作檔",
    "en": "Open project"
  },
  "k636f4f38bd61": {
    "zh-HK": "載入後會取代目前的進度。如要保留，請先下載原有工作檔。",
    "en": "Opening this file replaces this session. Save your current work first if you want to keep it."
  },
  "k97dd8d6de73f": {
    "zh-HK": "先儲存",
    "en": "Save first"
  },
  "k1800e4dbf3b7": {
    "zh-HK": "取消",
    "en": "Cancel"
  },
  "k454e67ce328c": {
    "zh-HK": "載入",
    "en": "Open"
  },
  "k4caa36f5d05c": {
    "zh-HK": "已載入工作檔。",
    "en": "Project opened."
  },
  "kdf10c5d6c7b4": {
    "zh-HK": "這份檔案不適用。請選擇本作品匯出的工作檔。",
    "en": "Choose a valid file previously saved from this activity."
  },
  "kc65c933569a5": {
    "zh-HK": "作品與顯示",
    "en": "Work and display"
  },
  "k559de1991d13": {
    "zh-HK": "匯出圖卡",
    "en": "Export a card"
  },
  "k89fa1b6c7de2": {
    "zh-HK": "下載工作檔",
    "en": "Save project"
  },
  "kade0b2af36a6": {
    "zh-HK": "開啟工作檔",
    "en": "Open project"
  },
  "k9901af49ec96": {
    "zh-HK": "教師手記與資料來源",
    "en": "Teaching notes and sources"
  },
  "k8ab674115cc3": {
    "zh-HK": "退出全螢幕",
    "en": "Exit full screen"
  },
  "kf46fc0c3957d": {
    "zh-HK": "全螢幕",
    "en": "Full screen"
  },
  "kf5acf9a9eed1": {
    "zh-HK": "重新開始",
    "en": "Start over"
  },
  "ka09f973fdea4": {
    "zh-HK": "活動內容只在這一頁處理。離開前請另存工作檔，在共用裝置上使用後請關閉分頁。",
    "en": "All activity data stays on this page. Save before leaving. Close the tab on a shared device."
  },
  "k8f3710caaef7": {
    "zh-HK": "教師手記",
    "en": "Teaching notes"
  },
  "k1017c63cd0b2": {
    "zh-HK": "資料來源",
    "en": "References"
  },
  "kfede16efe167": {
    "zh-HK": "作品圖卡",
    "en": "Your card"
  },
  "k46f9544fda95": {
    "zh-HK": "下載圖卡",
    "en": "Save PNG"
  },
  "k62ad7f590e2b": {
    "zh-HK": "列印",
    "en": "Print"
  },
  "k52e42641d4e4": {
    "zh-HK": "分享",
    "en": "Share"
  },
  "k1ab23415058a": {
    "zh-HK": "工作檔",
    "en": "Project"
  },
  "kf380772ecfb4": {
    "zh-HK": "分享前請核對畫面及文字，避免包含個人資料。",
    "en": "Check the picture and text for personal details before sharing."
  },
  "kab10523f10ed": {
    "zh-HK": "可先下載，再傳送圖卡。",
    "en": "Download the card to share it."
  },
  "kfd22e67bd4fb": {
    "zh-HK": "暫時未能匯出，請再試一次。",
    "en": "Could not export. Please try again."
  },
  "kef8921a9b938": {
    "zh-HK": "教師手記",
    "en": "Notes"
  },
  "kabe77e262114": {
    "zh-HK": "活動",
    "en": "Activities"
  },
  "k003afa5c8d12": {
    "zh-HK": "匯出",
    "en": "Export"
  },
  "kdc927c5c41c8": {
    "zh-HK": "更多選項",
    "en": "More"
  },
  "k8955ba2df942": {
    "zh-HK": "此裝置未能切換全螢幕。",
    "en": "Full screen is unavailable."
  },
  "ke9a6c94317f8": {
    "zh-HK": "重新開始？",
    "en": "Start over?"
  },
  "kfe2b2612ed6d": {
    "zh-HK": "這次活動的紀錄將會清除。",
    "en": "This clears the current activity."
  },
  "kc5a7f89296f4": {
    "zh-HK": "1 月 ",
    "en": "Jan "
  },
  "kb240ed61fc51": {
    "zh-HK": " 日",
    "en": ""
  },
  "kb85bb61f48a6": {
    "zh-HK": "翌日 ",
    "en": "+1d "
  },
  "kfef9448367b6": {
    "zh-HK": "沒有確認",
    "en": "None confirmed"
  },
  "kc5f759b40597": {
    "zh-HK": "基準不足",
    "en": "No baseline"
  },
  "kf1a1d156d0b2": {
    "zh-HK": "未標記",
    "en": "Unmarked"
  },
  "k6c768e832132": {
    "zh-HK": "未確認轉風",
    "en": "No turn confirmed"
  },
  "k9bbe67ddad00": {
    "zh-HK": "同時出現",
    "en": "Tie"
  },
  "ka762973f65fa": {
    "zh-HK": "沒有預測",
    "en": "No prediction"
  },
  "k84c5244c9869": {
    "zh-HK": "氣溫",
    "en": "Temp"
  },
  "k032d5068a263": {
    "zh-HK": "自選",
    "en": "Custom"
  },
  "kb63348d2cec2": {
    "zh-HK": " 日",
    "en": " Jan"
  },
  "ke48fec30f445": {
    "zh-HK": "首三次風速均須達每小時 5 公里，並有至少兩次風向相同，才有基準。其後連續三次須達同一風速門檻、各偏離基準至少 90°，而三者相差不超過 45°。記下第一個讀數的時間。",
    "en": "All first three speeds must reach 5 km/h and at least two directions must match. After that, find three consecutive readings at or above 5 km/h, all at least 90° from the baseline and within 45° of one another. Mark the first time."
  },
  "kc70f4465b39b": {
    "zh-HK": "香港　／　2026 年 1 月歷史觀測",
    "en": "Hong Kong  /  January 2026 archive"
  },
  "kac333e2e3fc1": {
    "zh-HK": "觀測時段",
    "en": "Window"
  },
  "k6da2d3eecc4f": {
    "zh-HK": "自選時段和測站",
    "en": "Choose a time and stations"
  },
  "k16eb2491f610": {
    "zh-HK": "自行出題",
    "en": "Build a case"
  },
  "k15e1473df9c3": {
    "zh-HK": "在 2026 年 1 月選擇四小時，三站均採用同一香港時間。更換自選題會取代其作答紀錄。",
    "en": "Choose four hours in January 2026. All three stations use Hong Kong time. A new custom case replaces your previous custom answers."
  },
  "k7942943a0988": {
    "zh-HK": "一月",
    "en": "January"
  },
  "kbbc339a11e02": {
    "zh-HK": "開始時間",
    "en": "Start"
  },
  "k12f42d728e24": {
    "zh-HK": "開啟自選題",
    "en": "Open custom case"
  },
  "kfb14ee06372e": {
    "zh-HK": "保留原資料的缺測、靜風及方向不定紀錄。部分組合可能無法判定先後。",
    "en": "Gaps, calm and variable winds are retained. Some selections cannot be ranked."
  },
  "kaed8f4898728": {
    "zh-HK": "測站 ",
    "en": "Station "
  },
  "k325daed14f0d": {
    "zh-HK": "最先確認",
    "en": "First confirmed"
  },
  "kf579ebdb5149": {
    "zh-HK": "證據",
    "en": "Evidence"
  },
  "kbae4b5cde010": {
    "zh-HK": "我的預測",
    "en": "My prediction"
  },
  "k273e48f074d0": {
    "zh-HK": "找出轉風時間",
    "en": "Find the turns"
  },
  "k78688ec7883d": {
    "zh-HK": "預測哪站最先轉風",
    "en": "Predict the first station"
  },
  "kdcfce2d4d85a": {
    "zh-HK": "判讀規則",
    "en": "Rule"
  },
  "kb986f5021bdd": {
    "zh-HK": "沒有",
    "en": "None"
  },
  "kf33ccbea2ab8": {
    "zh-HK": "可以先作預測，再播放四小時紀錄。",
    "en": "Make a prediction before playing four hours of observations."
  },
  "k4a5e09cbb2a9": {
    "zh-HK": "哪一站最先轉風？",
    "en": "Which station turns first?"
  },
  "ka880fdbf64fa": {
    "zh-HK": "香港地形及三個測站的風向，對應讀數列於測站面板。",
    "en": "Hong Kong terrain with wind arrows at three stations. See readings in the station panel."
  },
  "k1785714d86d5": {
    "zh-HK": "箭嘴指向風吹往的方向",
    "en": "Arrows point downwind"
  },
  "ka2d37a9a5eca": {
    "zh-HK": "每格 10 分鐘",
    "en": "10 min / step"
  },
  "k131a6179335e": {
    "zh-HK": "前十分鐘",
    "en": "Back ten minutes"
  },
  "k5f3bc03224f1": {
    "zh-HK": "播放",
    "en": "Play"
  },
  "k21a2feb1da08": {
    "zh-HK": "後十分鐘",
    "en": "Ahead ten minutes"
  },
  "k58f74e2f5136": {
    "zh-HK": "移動觀測時間",
    "en": "Observation time"
  },
  "k089d37108e30": {
    "zh-HK": "測站讀數",
    "en": "Station readings"
  },
  "ka9b37afbfb5e": {
    "zh-HK": "隱藏站名",
    "en": "Hide names"
  },
  "k72724229faf2": {
    "zh-HK": "顯示站名",
    "en": "Show names"
  },
  "k0a9f92c42a50": {
    "zh-HK": "風向名稱指風的來向。北風從北面吹向南面。",
    "en": "Wind names describe the source. A north wind blows south."
  },
  "k7220e1efa209": {
    "zh-HK": "氣溫與風向",
    "en": "Temperature and wind"
  },
  "k3d8474370e65": {
    "zh-HK": "已播放的氣溫與風向時序",
    "en": "Temperature and wind revealed so far"
  },
  "k74818c4cff16": {
    "zh-HK": "歷史資料，只供教學。",
    "en": "Historical observations for classroom use."
  },
  "k298d4316a7ee": {
    "zh-HK": "判讀吻合。",
    "en": "Your reading agrees."
  },
  "k8df9f325384d": {
    "zh-HK": "首三次讀數未能建立基準。",
    "en": "The initial readings cannot establish a reference."
  },
  "kbeeab61114ba": {
    "zh-HK": "比較這三次連續讀數。",
    "en": "Compare the three highlighted readings."
  },
  "kddde47a4597c": {
    "zh-HK": "這三次中有弱風、不定、靜風或缺測，不能連起來。",
    "en": "A weak, variable, calm or missing value breaks this run."
  },
  "k075d2c6bb406": {
    "zh-HK": "其中至少一次與基準相差不足 90°。",
    "en": "At least one reading is less than 90° from the baseline."
  },
  "kefb4f7b8994b": {
    "zh-HK": "三次風向之間相差超過 45°。",
    "en": "The three directions are over 45° apart."
  },
  "k38e5f5f6017f": {
    "zh-HK": "這組符合條件，但較早已有一組。",
    "en": "This qualifies, but an earlier run also qualifies."
  },
  "kb25149ea416a": {
    "zh-HK": "基準",
    "en": "Reference"
  },
  "k71d039ee48de": {
    "zh-HK": "最先三次的風向與風速",
    "en": "First three observations"
  },
  "k23049c0c3fb6": {
    "zh-HK": "從選定時間起的三次讀數",
    "en": "Three observations from this time"
  },
  "k77445b477818": {
    "zh-HK": "第一組符合規則的起點",
    "en": "Start of the first qualifying run"
  },
  "k5ba53c4cec7c": {
    "zh-HK": "選擇時間或結論",
    "en": "Choose a time or result"
  },
  "kf082e2c59499": {
    "zh-HK": "溫差比較基準三次及轉風三次的平均氣溫。",
    "en": "Temperature change compares the two three-sample means."
  },
  "kb4ac09fa0f82": {
    "zh-HK": "下一站",
    "en": "Next station"
  },
  "k4faa96e8e146": {
    "zh-HK": "重新判讀",
    "en": "Try again"
  },
  "k56562f9ecfa9": {
    "zh-HK": "核對三站",
    "en": "Check all"
  },
  "k85612ad445ac": {
    "zh-HK": "換一天對照",
    "en": "Compare another day"
  },
  "k582cf6f74d60": {
    "zh-HK": "連續三次，從哪一刻開始？",
    "en": "When does a three-reading turn begin?"
  },
  "kc4926f72e003": {
    "zh-HK": "按下方箭嘴或曲線選取起點",
    "en": "Tap any arrow or line to mark the start"
  },
  "k4a4d446e891c": {
    "zh-HK": "綠色為核對結果",
    "en": "Green = confirmed"
  },
  "kb0de055852b9": {
    "zh-HK": "氣溫、風向與判讀位置。可在時間選單選擇。",
    "en": "Temperature, wind and proposed turn. Choose a time from the list."
  },
  "k4fd73c9d25a0": {
    "zh-HK": "預測",
    "en": "Prediction"
  },
  "k5c546209603b": {
    "zh-HK": "按規則判讀",
    "en": "Result"
  },
  "k9393410c4588": {
    "zh-HK": "課堂判讀規則",
    "en": "Classroom rule"
  },
  "kb49c692f4205": {
    "zh-HK": "圓點表示弱風、風向不定、靜風或缺測，判讀時會中斷計算。可回到觀測回放查看數值。",
    "en": "Dots break a run. Return to playback for weak, variable, calm or missing readings."
  },
  "kb90c97ec329b": {
    "zh-HK": "最先",
    "en": "First"
  },
  "k59c9c6594aec": {
    "zh-HK": "測站",
    "en": "Station"
  },
  "kd72639d8e623": {
    "zh-HK": "轉風時間",
    "en": "Turn"
  },
  "k542712678f8f": {
    "zh-HK": "溫差",
    "en": "Change"
  },
  "k935ff71b2265": {
    "zh-HK": "各站的溫差圖",
    "en": "Temperature change by station"
  },
  "k1f41b0beb0e8": {
    "zh-HK": "轉風時一定會降溫嗎？",
    "en": "Does turning wind always mean cooling?"
  },
  "k0132dde29c60": {
    "zh-HK": "對照時段",
    "en": "Compare with"
  },
  "kdc8b1455c690": {
    "zh-HK": "交換時段",
    "en": "Swap"
  },
  "ke1dc5e77fd43": {
    "zh-HK": "找一個反例",
    "en": "Find a counterexample"
  },
  "kcdf16c186e55": {
    "zh-HK": "溫差是轉風三次讀數的平均氣溫，減去最初三次的平均氣溫。沒有足夠資料時顯示橫線。",
    "en": "Change is the mean temperature at the three turn readings minus the mean at the first three readings. A dash means no comparison is possible."
  },
  "k60f84ad2656b": {
    "zh-HK": "同時出現不代表存在因果關係。地形、日照和其他因素也可能影響氣溫。",
    "en": "Timing alone cannot establish causation. Terrain, sunshine and other factors can also matter."
  },
  "kd4f6c13bf64c": {
    "zh-HK": "哪一天、哪一站的紀錄最能支持你的說法？",
    "en": "Which date and station best support your conclusion?"
  },
  "kefbda5978db3": {
    "zh-HK": "比較兩個時段，列出站名、時間和溫差。",
    "en": "Use the station, time and temperature change in two windows."
  },
  "k58463b79e65e": {
    "zh-HK": "匯出兩段觀測紀錄",
    "en": "Export both observations"
  },
  "k9019de5d4611": {
    "zh-HK": "暫停",
    "en": "Pause"
  },
  "k52cab01d5c50": {
    "zh-HK": "最高陣風 ",
    "en": "Gust "
  },
  "k69657e86803e": {
    "zh-HK": "這次讀數不作轉風判讀。",
    "en": "Excluded from turn detection."
  },
  "k395739fe49ac": {
    "zh-HK": "首三次建立基準，最後兩次之後的讀數不足。",
    "en": "Reserve the first three as reference. The last two cannot start a triple."
  },
  "kc3e71750f7ff": {
    "zh-HK": "比較同一時段不同地點的觀測，以一致條件判斷先後，再找一個反例。適合高小科學、初中地理及數據探究。",
    "en": "Use one rule to compare observations from several stations, then look for a counterexample. For upper primary science, lower secondary geography and data inquiry."
  },
  "k33c0fcfe4d9b": {
    "zh-HK": "先預測 · 2 分鐘",
    "en": "Predict · 2 min"
  },
  "k1c957f8fe492": {
    "zh-HK": "按站點或讀數切換。先不看站名，用 A、B、C 預測哪站最先轉風。播放後可揭開站名。箭嘴指風吹往的方向，文字是來向。",
    "en": "Select a station. Predict using A, B and C before showing the names. Arrows show where air goes. The written direction is where it comes from."
  },
  "k94bbc5d2f153": {
    "zh-HK": "找三次讀數 · 6 分鐘",
    "en": "Find three readings · 6 min"
  },
  "k0ade5dbc1444": {
    "zh-HK": "找反例 · 5 分鐘",
    "en": "Compare cases · 5 min"
  },
  "kad947de05431": {
    "zh-HK": "比較第 01 和 02 段的溫差，再比較第 02 和 03 段的相同三個站。試試第 04 段的同時轉風，以及第 06 段的缺測。",
    "en": "Contrast windows 01 and 02, then compare the same three stations in 02 and 03. Look for a tie in 04 and gaps in 06."
  },
  "kc3d27a702aa5": {
    "zh-HK": "這是自訂課堂規則，並非天文台的氣象判定。沒有確認可能是未有足夠連續讀數。風向和風速為十分鐘平均值，氣溫為同一時間的一分鐘平均值。地形僅供定位，箭嘴及短線只代表測站讀數。請勿用作即時天氣或安全決定。",
    "en": "This is a classroom rule. It is not an HKO meteorological classification. An unconfirmed event can reflect incomplete observations. Wind is a ten-minute mean. Temperature is a one-minute mean at the same time. Only station observations are shown. Not for current weather or safety decisions."
  },
  "kbf04c099cc26": {
    "zh-HK": "按觀測時刻配對。保留缺測。原始資料的知識產權屬政府所有。",
    "en": "Matched by observation time. Gaps retained. Original data rights held by Government."
  },
  "k91aae33140be": {
    "zh-HK": "我的判讀 ",
    "en": "My mark "
  },
  "k1375ffaa7d49": {
    "zh-HK": "按規則 ",
    "en": "Rule "
  },
  "k53795762b350": {
    "zh-HK": "轉風和氣溫",
    "en": "Turning wind and temperature"
  },
  "k2f7f5e74235c": {
    "zh-HK": "預測 ",
    "en": "Prediction "
  },
  "kb3321e7f52d7": {
    "zh-HK": "箭嘴指風吹往的方向",
    "en": "Arrows point downwind"
  },
  "k90b2d10bc1a5": {
    "zh-HK": "溫差為轉風三次的平均氣溫減去首三次的平均氣溫。缺測不作推算。",
    "en": "Temperature change compares the two groups of three. Missing values not inferred."
  },
  "ke5644e5efb47": {
    "zh-HK": "課堂判讀，僅供研究歷史觀測。符號只代表測站位置。",
    "en": "Classroom rule for archived station observations only."
  },
  "k730cf41f7e72": {
    "zh-HK": "觀測回放",
    "en": "Playback"
  },
  "k979cb1904aef": {
    "zh-HK": "轉風判讀",
    "en": "Find turns"
  },
  "k749467b5a5dd": {
    "zh-HK": "兩日對照",
    "en": "Compare"
  },
  "ka3901d54d0c4": {
    "zh-HK": "最後一段可從 1 月 31 日 19:50 開始。",
    "en": "The last window starts at 19:50 on 31 January."
  },
  "kf97821e85df2": {
    "zh-HK": "請選擇三個不同測站。",
    "en": "Select three different stations."
  }
}

// The two languages of the shared desk and the authored task prompts.
export const dd365Texts = {
  'zh-HK': {
    graphics: '繪圖方式',
    flat: '另開輕量版',
    depth: '另開立體版',
    alternate: '從示例開始，本頁保留。立體效果視裝置的圖像處理能力而定。',
    flatOn: '正在使用輕量繪圖。學習任務及計算方式維持不變。',
    chapters: '章節',
    back: '返回作品目錄',
    about: '作品資料',
    native: '顯示原有工具列',
    nativeOff: '收起原有工具列',
    home: '活動',
    common: '課堂工具',
    actions: '學科操作',
    undo: '復原',
    redo: '重做',
    restart: '另開一次活動',
    retry: '重新開始',
    retryBody: '另開一頁由示例開始，本頁的進度會保留至關閉為止。',
    fresh: '開啟新分頁',
    cancel: '取消',
    disabled: '目前沒有可以復原的步驟。',
    original: '原有工具',
    files: '檔案',
    desk: '教學',
    close: '關閉',
    return: '返回活動',
    done: '完成',
    lang: '切換課堂工具語言至英文',
    language: 'EN',
    frameOnly: '課堂工具已切換為繁體中文，原有教材保留原文。',
    fullLang: '已切換至繁體中文。',
    room: '教師桌',
    plan: '備課',
    send: '派題',
    review: '看回應',
    team1: '個人',
    team2: '二人一組',
    team3: '小組',
    length: '課堂時間',
    minutes: '分鐘',
    timed: '建議時間',
    step0: '想一想',
    step1: '動手做',
    step2: '說明發現',
    step: '步驟',
    next: '下一步',
    prev: '上一步',
    board: '投影題目',
    boardNow: '在本頁投影',
    second: '另開投影視窗',
    otherWindow: '投影視窗已開啟。請只分享題目視窗。',
    focus: '顯示投影視窗',
    end: '結束投影',
    hide: '遮蓋題目',
    reveal: '顯示題目',
    covered: '已暫停投影',
    free: '請看老師示範',
    start: '開始計時',
    pause: '暫停計時',
    clearTime: '重新計時',
    timeEnd: '時間到',
    pen: '畫筆',
    rubber: '清除筆畫',
    hideToolbar: '隱藏工具列',
    view: '檢視',
    question: '本節問題',
    penHint: '在題目上畫線，或點選起點和終點。切換步驟後可返回查看。',
    presentHint: '投影只顯示預設題目和課堂筆畫。請在返回教學頁前停止分享螢幕。',
    blocked: '視窗未能開啟。請選「在本頁投影」。',
    onPage: '結束後返回本頁活動。',
    showWork: '示範目前作品',
    showWorkHint: '這會顯示作品現有內容。請先檢查姓名、相片和答案。',
    nativeGuide: '原有教學指引',
    more: '教學提示與資料',
    expected: '學習成果',
    check: '課前留意',
    choose: '選擇開場步驟',
    handout: '下載任務紙',
    print: '列印或另存 PDF',
    assignBody: '學生開啟後會看見所選步驟，然後進入相同的活動示例。',
    link: '複製題目連結',
    qr: '學生題目二維碼',
    noLink: '這個版本只在本機使用。請投影題目或下載任務紙交給學生。',
    noState: '連結只包含預設步驟，不會傳送目前作品、姓名或答案。學生仍須有權使用學校入口。',
    copied: '已複製題目連結。',
    selectLink: '請複製已選取的網址。',
    openTask: '開始活動',
    safety: '不含作答資料',
    taskHint: '活動後，在「檔案」開啟「學習卡」，寫下自己的發現。',
    filesTitle: '作品與學習卡',
    work: '目前作品',
    continue: '繼續編輯',
    save: '下載工作檔',
    open: '開啟工作檔',
    solo: '課堂紀錄',
    card: '學習卡',
    cardHint: '寫下觀察，下載後交給老師。',
    fileHint: '工作檔和學習卡用途不同。離開前請另存所需檔案。',
    noFile: '目前畫面可另存學習卡。',
    tip: '只保留在這個分頁，不會自動交給老師。',
    safe: '毋須填寫姓名。請避免寫入個人資料。',
    a0: '我的想法',
    a1: '我做了甚麼',
    a2: '我的證據',
    ph0: '我原先認為……',
    ph1: '我改動了……',
    ph2: '我觀察到……因此……',
    openCard: '開啟學習卡',
    downloadCard: '下載學習卡',
    printCard: '列印學習卡',
    workCard: '交給老師的檔案為 .dd365card。原有作品請另存工作檔。',
    nothing: '請先寫下一項觀察。',
    wrong: '這份學習卡不適用。請核對作品編號、活動和檔案內容。',
    replace: '用檔案取代現有學習卡？',
    replaceHint: '目前這張學習卡的內容將會被取代，課堂作品維持不變。',
    confirm: '確認取代',
    ready: '已建立下載，請檢查下載資料夾。',
    opened: '已開啟本作品的學習卡。',
    reviewTitle: '比較同一題的回應',
    collect: '開啟學生學習卡',
    moreCards: '加入學習卡',
    how: '請學生從「檔案」下載學習卡，經學校原有渠道交回。可一次選取多份檔案，在本機並排閱讀。',
    accepts: '只讀取本活動的 .dd365card，每次課堂最多 50 份。關閉分頁後清除。',
    loaded: '已讀取',
    omit: '未能加入',
    badGroup: '只接受本活動的有效學習卡。請核對檔案、大小和數量。',
    clearGroup: '清除這批回應',
    areYouSure: '從本頁清除全部回應？',
    stillThere: '原來下載的檔案不會刪除。',
    clear: '清除',
    blank: '未填寫',
    side: '選兩份並排閱讀',
    response: '學習卡',
    prevCard: '上一份',
    nextCard: '下一份',
    error: '這個操作暫時未能使用，請查看原有工具。',
    challenge: '課堂任務紙',
    demo: '放大示範',
    stop: '停止',
    status: '投影中',
    notice: '資料只在本機處理',
    guide: '操作說明',
    shortcuts: '投影時可用左右鍵轉頁、空白鍵計時、P 鍵畫線、Esc 鍵離開。',
    fileClass: '下載及分享',
    report: '學習卡摘要',
    take: '用此步驟開始',
    join: '學生預覽',
    manual: '返回教師桌',
    nativeTip: '學科工具可在原有工作區使用。',
    mode: '顯示選項',
    tag: '課堂',
  },
  en: {
    graphics: 'Rendering',
    flat: 'Open a lighter view',
    depth: 'Open the 3D view',
    alternate: 'The example opens in a new tab. The current tab stays open. 3D depends on device support.',
    flatOn: 'The lighter view keeps the same task and calculations.',
    chapters: 'Chapters',
    back: 'Back to the collection',
    about: 'About this activity',
    native: 'Show original toolbar',
    nativeOff: 'Hide original toolbar',
    home: 'Activity',
    common: 'Class tools',
    actions: 'Activity controls',
    undo: 'Undo',
    redo: 'Redo',
    restart: 'Open a fresh activity',
    retry: 'Start over',
    retryBody: 'A fresh example will open in a new tab. Work in this tab stays here until you close it.',
    fresh: 'Open in a new tab',
    cancel: 'Cancel',
    disabled: 'There is nothing to undo yet.',
    original: 'Original tools',
    files: 'Files',
    desk: 'Teach',
    close: 'Close',
    return: 'Back to activity',
    done: 'Done',
    lang: 'Switch class tools to Traditional Chinese',
    language: '繁',
    frameOnly: 'Class tools are now in English. The lesson retains its original language.',
    fullLang: 'Switched to English.',
    room: 'Teacher desk',
    plan: 'Plan',
    send: 'Assign',
    review: 'Review',
    team1: 'Individual',
    team2: 'Pairs',
    team3: 'Groups',
    length: 'Lesson time',
    minutes: 'min',
    timed: 'Suggested time',
    step0: 'Think',
    step1: 'Try',
    step2: 'Explain',
    step: 'Step',
    next: 'Next',
    prev: 'Back',
    board: 'Present',
    boardNow: 'Present here',
    second: 'Open board window',
    otherWindow: 'Board open. Share only the question window.',
    focus: 'Show board window',
    end: 'End presentation',
    hide: 'Cover',
    reveal: 'Reveal',
    covered: 'Screen covered',
    free: 'Watch the demonstration',
    start: 'Start timer',
    pause: 'Pause timer',
    clearTime: 'Restart timer',
    timeEnd: 'Time is up',
    pen: 'Pen',
    rubber: 'Clear marks',
    hideToolbar: 'Hide tools',
    view: 'View',
    question: 'Lesson question',
    penHint: 'Draw, or tap two endpoints. Your marks stay with this step.',
    presentHint: 'The board shows preset prompts and marks only. Stop sharing before you return to the desk.',
    blocked: 'Window unavailable. Choose Present here.',
    onPage: 'Return to this activity after presenting.',
    showWork: 'Show current work',
    showWorkHint: 'The current work will be visible. Check names, photos and answers first.',
    nativeGuide: 'Activity guide',
    more: 'Notes and sources',
    expected: 'Outcome',
    check: 'Before class',
    choose: 'Start at',
    handout: 'Save task sheet',
    print: 'Print or save PDF',
    assignBody: 'Students see the chosen prompt, then enter the same example.',
    link: 'Copy task link',
    qr: 'Student task QR code',
    noLink: 'This version is local. Present the prompt or give students the task sheet.',
    noState:
      'Links contain a preset step only. No session, names or answers are sent. Students need access to the site.',
    copied: 'Link copied.',
    selectLink: 'Copy the selected address.',
    openTask: 'Start activity',
    safety: 'No responses included',
    taskHint: 'After the activity, open Response card in Files to record a finding.',
    filesTitle: 'Work and responses',
    work: 'Current work',
    continue: 'Keep editing',
    save: 'Save project',
    open: 'Open project',
    solo: 'Class record',
    card: 'Response card',
    cardHint: 'Record a finding and give the file to your teacher.',
    fileHint: 'Projects and response cards are separate. Save what you need before leaving.',
    noFile: 'Save a response card for this activity.',
    tip: 'Kept in this tab only. Nothing is sent automatically.',
    safe: 'No name needed. Leave out personal details.',
    a0: 'My prediction',
    a1: 'What I tried',
    a2: 'My evidence',
    ph0: 'At first I thought…',
    ph1: 'I changed…',
    ph2: 'I noticed… so…',
    openCard: 'Open response',
    downloadCard: 'Save response',
    printCard: 'Print response',
    workCard: 'Give the .dd365card file to your teacher. Save the project separately.',
    nothing: 'Add one observation first.',
    wrong: 'This card cannot be used here. Check the activity and the file.',
    replace: 'Replace this response with the selected file?',
    replaceHint: 'Only the response card will be replaced. Your activity stays intact.',
    confirm: 'Replace',
    ready: 'Download started. Check your Downloads.',
    opened: 'Response card opened.',
    reviewTitle: 'Compare responses',
    collect: 'Open student cards',
    moreCards: 'Add cards',
    how: 'Students save a card in Files and hand it in through your existing channel. Select several files to compare them here.',
    accepts: 'Only .dd365card files for this activity. Up to 50 in this tab. Closing the tab clears the list.',
    loaded: 'Loaded',
    omit: 'Skipped',
    badGroup: 'Check the activity, file size and the 50-card limit.',
    clearGroup: 'Clear these cards',
    areYouSure: 'Remove all responses from this tab?',
    stillThere: 'Your downloaded files will be untouched.',
    clear: 'Clear',
    blank: 'No response',
    side: 'Choose two to compare',
    response: 'Response',
    prevCard: 'Previous card',
    nextCard: 'Next card',
    error: 'This action is unavailable. Check the original toolbar.',
    challenge: 'Task sheet',
    demo: 'Enlarge activity',
    stop: 'Stop',
    status: 'Presenting',
    notice: 'Processed on this device',
    guide: 'Controls',
    shortcuts: 'On the board, use arrows to step, Space for the timer, P to mark and Esc to exit.',
    fileClass: 'Download and share',
    report: 'Response summary',
    take: 'Use this step',
    join: 'Preview as a student',
    manual: 'Return to desk',
    nativeTip: 'Use subject tools on the original stage.',
    mode: 'Display options',
    tag: 'Class',
  },
}
export const dd365Lessons = {
  main: {
    id: '020',
    view: 'main',
    slug: 'wind-shift',
    area: 'explore',
    subject: {
      'zh-HK': '天氣與數據',
      en: 'Weather and data',
    },
    team: 3,
    doIt: {
      'zh-HK': '隱藏站名，逐步播放同一天的紀錄。選一站，查核連續三筆風向。',
      en: 'Hide station names. Step through a single day and check three consecutive readings at one station.',
    },
    explain: {
      'zh-HK': '哪三筆紀錄令你改變最初的選擇？若只看一次觀測會怎樣？',
      en: 'Which three readings changed your first choice? What if you used one reading alone?',
    },
    expect: {
      'zh-HK': '一個附有三筆觀測的轉向判斷',
      en: 'A wind-shift claim backed by three readings',
    },
    limit: {
      'zh-HK': '先列明班內的判準。這是歷史觀測練習，不能當作天氣預報或警告。',
      en: 'Agree a class rule first. This uses historical data, not a live forecast or warning.',
    },
    title: {
      'zh-HK': '哪區先轉風向？',
      en: 'Which District Felt It First?',
    },
    ask: {
      'zh-HK': '遮住站名，你能從風向和氣溫看出先後嗎？',
      en: 'Can you spot the first shift without seeing the station names?',
    },
    start: '',
    dark: false,
    accent: '#1b617e',
    feature: false,
  },
}

export const dd365Files = {
  main_primary_1: {
    'zh-HK': '匯出圖卡與列印',
    en: 'Export or print a card',
  },
}
