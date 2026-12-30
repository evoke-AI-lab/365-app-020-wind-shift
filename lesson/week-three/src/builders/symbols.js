// Original teaching symbols. Never depend on colour alone, an icon font or remote artwork.
const ink='#1e4653'
const symbols={
  museum:['#5f49a5','M3 9 12 4 21 9H3Zm1 11h16M6 12v5m4-5v5m4-5v5m4-5v5'],
  pier:['#086d85','M3 18q2 3 4.5 0 2.2 3 4.5 0 2.3 3 4.5 0 2.5 3 4.5 0M6 16l-2-5 8-2 8 2-2 5M7 9V5h10v4M12 3v2m0 4v6'],
  hotel:['#b64b38','M3 5v15m18 0v-9q0-3-3-3h-5v6H3m2-4a2 2 0 1 0 4 0 2 2 0 1 0-4 0m8 4h8'],
  library:['#2167a0','M12 6Q8 3 3 5v14q5-2 9 1 4-3 9-1V5q-5-2-9 1Zm0 0v14M6 9h3m6 0h3'],
  fire:['#ba4223','M11 3c1 5-7 7-6 12 1 8 14 8 14-1q0-3-3-6l-1 3q0-5-4-8Zm1 10q-6 7 0 8 6-1 0-8Z'],
  medical:['#08765e','M9 3h6v6h6v6h-6v6H9v-6H3V9h6Z'],
  theatre:['#973e78','M3 4h18v16h-3L15 13q4-2 4-9M5 4q0 7 4 9l-3 7H3Zm9 3v6m-2-3h4M8 20h8'],
  rail:['#345c90','M5 16V6q0-3 7-3t7 3v10q0 2-2 2H7q-2 0-2-2Zm0-5h14M9 14.5h.1m5.9 0h.1M8 18l-3 3m11-3 3 3M6 6h12'],
  mail:['#05775c','M3 5h18v14H3ZM3 6l9 7 9-7m-18 12 6-6m6 0 6 6'],
  heritage:['#a25a20','M3 11 12 4l9 7m-15 0v9h6m-3-7h2m9 0v-3l-2 2a4.5 4.5 0 1 0 3 5m-1-4h-3'],
  market:['#a34620','M3 10h18l-3 10H6ZM6 10l4-6m8 6-4-6m-4 9v4m4 0v-4'],
  sport:['#2266a3','M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM3 12h18M12 3v18M6 6q6 6 0 12m12-12q-6 6 0 12'],
  arts:['#7b4398','M12 3a9 9 0 0 0 0 18q3 0 2-3-1-4 3-3 4 0 4-4 0-8-9-8ZM7 12h.6M9 8h.6M14 7h.6M17 10h.6'],
  pool:['#096c93','M2 14q2 2 5 0t5 0 5 0 5 0M2 19q2 2 5 0t5 0 5 0 5 0M6 12l6-5-3-3-4 1m7 2 3 5M16 7a2 2 0 1 0 4 0 2 2 0 0 0-4 0'],
  police:['#405c9a','M12 3 4 6v6q0 5 8 9 8-4 8-9V6Zm0 5 1.5 2.4 2.5.3-2 2 .5 2.4-2.5-1.2-2.5 1.2.5-2.4-2-2 2.5-.3Z'],
  mall:['#9c4575','M5 8h14l2 12H3Zm4 2V7a3 3 0 1 1 6 0v3m-7 5h8'],
  temple:['#915516','M3 8q6 0 9-5 3 5 9 5ZM7 9v2l-4 3h18l-4-3V9m-11 6v5m12-5v5M3 21h18m-11-1v-3h4v3'],
  park:['#0a7357','M12 3q-6 0-5 5c-7 3-2 11 5 8 7 3 12-5 5-8q1-5-5-5Zm0 8v10m-4 0h8'],
  community:['#186780','M3 10 12 3 21 10M5 9v11h14V9M8 18q1-4 4-4t4 4M10 11a2 2 0 1 0 4 0 2 2 0 1 0-4 0'],
  civic:['#426e76','M4 20h16M5 19V8h14v11M9 11v6m6-6v6M12 8V2l6 2-6 2'],
  clock:['#b14b30','M5 12a7 7 0 1 0 14 0 7 7 0 1 0-14 0Zm7-4v4l3 2M9 2h6M9 22h6'],
}
export const colour=key=>symbols[key]?.[0]||ink
export const keyArt=(key,white=false)=>'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="'+(white?'#fff':colour(key))+'" stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round"><path d="'+symbols[key][1]+'"/></svg>'
const star='M12 2 15 8.3 22 9.4 17 14.3 18.3 21.3 12 18 5.7 21.3 7 14.3 2 9.4 9 8.3Z'
export const badge=(earned=true)=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+star+'" stroke="'+(earned?'#a05b0e':'#95b8ae')+'" stroke-linejoin="round" stroke-width="1.6" fill="'+(earned?'#ffce33':'#e2eee7')+'"/>'+(earned?'<path d="m6.3 10.7 4.2-.6 1.7-3.7" fill="none" stroke="#fff6bf" stroke-width="1.7" stroke-linecap="round"/>':'')+'</svg>'
export const pin='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22Q3 14 3 10a9 9 0 1 1 18 0q0 4-9 12Z" fill="#fd7650" stroke="#853827" stroke-width="1.4"/><circle cx="12" cy="10" r="3.3" fill="#fff9dd"/></svg>'
export const arrow=angle=>'<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="#fff9da" stroke="#e5b966" stroke-width="2"/><path transform="rotate('+angle+' 24 24)" d="M20 38V23h-9L24 9l13 14h-9v15Z" fill="#dc582c" stroke="#a44319" stroke-width="1.4" stroke-linejoin="round"/></svg>'
export const compass=(north,east,south,west)=>'<svg viewBox="0 0 90 90" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><circle cx="45" cy="46" r="40" fill="#b7cbc6"/><circle cx="45" cy="43" r="40" fill="#fffff7" stroke="#2b5661" stroke-width="2.5"/><path d="M46 34 62 26 54 42 62 60 46 52 28 60 36 42 28 26Z" fill="#d9ece3"/><path d="M22 43 45 37 68 43 45 49Z" fill="#548d96"/><path d="M36 44 45 20 54 44Z" fill="#eb583e"/><path d="M36 44 45 66 54 44Z" fill="#275563"/><circle cx="45" cy="44" r="4" fill="#fff3cb"/><g font-weight="800" font-size="14" text-anchor="middle" font-family="system-ui,sans-serif" fill="#244652"><text x="45" y="17" fill="#bd3d28">'+north+'</text><text x="76" y="48">'+east+'</text><text x="45" y="77">'+south+'</text><text x="14" y="48">'+west+'</text></g></svg>'
