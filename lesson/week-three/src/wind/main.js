// icons: Wind CloudSun Activity CircleGauge Compass ChartLine FlaskConical CalendarDays Thermometer Radio CirclePlay SkipBack SkipForward SlidersVertical ListChecks
import {
  run,
  $,
  $$,
  tx,
  en,
  btn,
  ib,
  icon,
  chosen,
  segments,
  select,
  listen,
  resize,
  cleanup,
  show,
  page,
  modal,
  dismiss,
  esc,
  toast,
  reduced,
  clamp,
} from '../shared/ui.js'
import { poster, box, text, fit, coords, line, label, mono } from '../shared/art.js'
import {
  initial,
  clean,
  newWindow,
  sample,
  selectCase,
  scenes,
  current,
  span,
  period,
  atTime,
  valid,
  base,
  turn,
  check,
  judge,
  delta,
} from './model.js'
import {
  sites,
  site,
  data,
  title,
  timeRange,
  answer,
  slot,
  dir,
  temp,
  change,
  universe,
  winds,
  linear,
  forecast,
  inks,
  letter,
} from './graphic.js'

let s = initial(),
  playing = false
const scene = () => sample(s)
const record = () => current(s)
const credit = '© 香港特別行政區政府 · 香港天文台 / 地政總署 · DATA.GOV.HK'
const options = () =>
  [...scenes, s.custom].map((p, i) => [
    i,
    (i === scenes.length ? tx("k032d5068a263") : String(i + 1).padStart(2, '0')) + ' · ' + timeRange(p),
  ])
const sceneLabel = (i = s.c) => options()[i][1]
const reveal = () => record().shown || record().checked
const reading = (row) => (row[1] == null ? '—' : row[1] + ' km/h')
const meanLabel = (v) => (v === null ? tx("kc5f759b40597") : dir(v))
const frameHeading = () =>
  period(scene().start + record().time) + tx("kb63348d2cec2") + '   ' + atTime(scene().start + record().time)
const explain = () =>
  tx("ke48fec30f445")
const style = (i) => `style="--station:${inks[i]};--signal:${forecast[i]}"`
function heading(question) {
  return `<div class="titleRow"><div><div class="over">${tx("kc70f4465b39b")}</div><h2>${question}</h2></div>
 <div class="caseControls">${select('case', tx("kac333e2e3fc1"), options(), s.c)}${ib('edit', tx("k6da2d3eecc4f"), 'SlidersVertical', 'tinted')}</div></div>`
}
function pickWindow() {
  const q = s.custom
  modal(
    tx("k16eb2491f610"),
    `<div class="stack">
 <p>${tx("k15e1473df9c3")}</p>
 <div class="pair">${select(
   'date',
   tx("k7942943a0988"),
   Array.from({ length: 31 }, (_, i) => [i + 1, String(i + 1)]),
   period(q.start),
 )}
 ${select(
   'time',
   tx("kbbc339a11e02"),
   Array.from({ length: 144 }, (_, i) => [i, atTime(i)]),
   q.start % 144,
 )}</div>
 ${q.ids
   .map((id, i) =>
     select(
       'choice' + i,
       letter(i),
       sites.map((v, k) => [k, site(k)]),
       id,
     ),
   )
   .join('')}
 <p id="caseError" role="alert"></p>
 ${btn('use', tx("k12f42d728e24"), 'ArrowRight', 'solid')}
 <p class="note">${tx("kfb14ee06372e")}</p></div>`,
  )
}
function tabs() {
  const p = scene(),
    showing = reveal() || page() === 'test'
  return `<div class="stationTabs">${p.ids.map((id, i) => btn('focus:' + i, title(p, i, showing), '', '', style(i) + ' ' + chosen(i === s.focus))).join('')}</div>`
}
function readout() {
  const p = scene(),
    r = record(),
    t = r.time
  return p.ids
    .map((id, i) => {
      const v = sites[id].data[p.start + t]
      return `<button data-act="focus:${i}" class="reading" type="button" ${style(i)} ${chosen(i === s.focus)}>
  <span class="sid">${letter(i)}</span><span class="grow"><b>${reveal() ? site(id) : tx("kaed8f4898728") + letter(i)}</b><small>${dir(v[0])}　${reading(v)}</small></span>
  <span class="degree">${temp(v[3])}</span>${v[0] < 8 ? `<span class="needle" style="--dir:${180 + v[0] * 45}deg">${icon('ArrowRight', 22)}</span>` : '<span class="needle">—</span>'}</button>`
    })
    .join('')
}
function prediction() {
  const r = record()
  if (r.checked)
    return `<div class="between"><h3>${tx("k325daed14f0d")} · ${answer(judge(data(scene())).winner)}</h3>${btn('_tab:test', tx("kf579ebdb5149"), 'ChartLine', 'tinted small')}</div>`
  if (r.seen > 2)
    return `<div class="stack"><p>${tx("kbae4b5cde010")} · <b>${answer(r.guess)}</b></p>${btn('_tab:test', tx("k273e48f074d0"), 'ArrowRight', 'solid')}</div>`
  return `<div class="stack guess"><div class="between"><h3>${tx("k78688ec7883d")}</h3>${ib('rule', tx("kdcfce2d4d85a"), 'CircleHelp', 'ghost')}</div>
 <div class="guessKeys">${['0', '1', '2', 'tie', 'none'].map((v, i) => btn('guess:' + v, i === 4 ? tx("kb986f5021bdd") : answer(v), '', r.guess === v ? 'solid' : '', chosen(r.guess === v))).join('')}</div>
 <p class="note">${tx("kf33ccbea2ab8")}</p></div>`
}
function mapTab() {
  const r = record()
  return `${heading(tx("k4a5e09cbb2a9"))}
 <div class="split windRoom">
 <div class="sky">
  <div class="stormTop"><span id="stamp">${frameHeading()}</span><span>HKT　/　+08</span></div>
  <canvas id="met" aria-label="${tx("ka880fdbf64fa")}"></canvas>
  <div class="windLegend">${icon('ArrowRight', 18)}${tx("k1785714d86d5")}<span>${tx("ka2d37a9a5eca")}</span></div>
  <div class="timeControls">${ib('step:-1', tx("k131a6179335e"), 'SkipBack', 'ghost')}<button type="button" data-act="play" id="play" class="square" aria-label="${tx("k5f3bc03224f1")}">${icon('Play')}</button>
   ${ib('step:1', tx("k21a2feb1da08"), 'SkipForward', 'ghost')}
   <input type="range" id="timebar" min="0" max="24" value="${r.time}" aria-label="${tx("k58f74e2f5136")}">
  </div>
 </div>
 <aside class="stack">
  <section class="panel pad stack signals"><div class="between"><h3>${tx("k089d37108e30")}</h3>${btn('names', reveal() ? tx("ka9b37afbfb5e") : tx("k72724229faf2"), reveal() ? 'EyeOff' : 'Eye', 'small', '' + (r.checked ? 'disabled' : ''))}</div>
   <div class="stationList">${readout()}</div>
   <p class="note">${tx("k0a9f92c42a50")}</p>
  </section>
  <section class="panel pad stack" id="prediction">${prediction()}</section>
 </aside>
 </div>
 <div class="panel pad mapChart"><div class="between"><h3 id="focusTitle">${title(scene(), s.focus, reveal())}</h3><p class="note">${tx("k7220e1efa209")}</p></div>
 <canvas id="line" aria-label="${tx("k3d8474370e65")}"></canvas>
 <p class="note" id="sampleText"></p></div><p class="note origin">${credit}　·　${tx("k74818c4cff16")}</p>`
}
function reason(i) {
  const a = data(scene())[i],
    r = record(),
    mark = r.marks[i],
    real = turn(a)
  if (mark === real) return tx("k298d4316a7ee")
  if (real === -2) return tx("k8df9f325384d")
  if (mark < 0) return tx("kbeeab61114ba")
  switch (check(a, mark)) {
    case 'gap':
      return tx("kddde47a4597c")
    case 'angle':
      return tx("k075d2c6bb406")
    case 'scatter':
      return tx("kefb4f7b8994b")
    case 'ok':
      return tx("k38e5f5f6017f")
    default:
      return ''
  }
}
function examples(i, k) {
  const p = scene(),
    a = data(p)[i]
  return `<div class="threeReadings">${a
    .slice(k, k + 3)
    .map(
      (v, j) =>
        `<div><small>${atTime(p.start + k + j)}</small><b>${dir(v[0])}</b> <span>${reading(v)}</span></div>`,
    )
    .join('')}</div>`
}
function detailed() {
  const p = scene(),
    r = record(),
    a = data(p),
    i = s.focus,
    answers = judge(a),
    k = r.marks[i]
  const done = r.checked,
    real = answers.turns[i]
  const preview = done && real >= 0 ? real : k >= 0 ? k : 0
  return `<div class="stack" ${style(i)}>
  <div class="between"><h3>${title(p, i, true)}</h3><span class="baseline">${tx("kb25149ea416a")} · ${meanLabel(base(a[i]))}</span></div>
  <p class="note">${preview === 0 ? tx("k71d039ee48de") : tx("k23049c0c3fb6")}</p>
  ${examples(i, preview)}
  <div class="field">${select('mark', tx("k77445b477818"), [[-3, tx("k5ba53c4cec7c")], [-1, slot(p, -1)], [-2, slot(p, -2)], ...Array.from({ length: 20 }, (_, j) => [j + 3, atTime(p.start + j + 3)])], k)}</div>
  ${done ? `<div class="tested"><h3>${slot(p, real)}　${change(answers.deltas[i])}</h3><p>${reason(i)}</p><p class="note">${tx("kf082e2c59499")}</p></div>` : ''}
  <div class="actions">${btn('focus:' + ((i + 1) % 3), tx("kb4ac09fa0f82"), 'ArrowRight', 'tinted grow')}${btn('check', done ? tx("k4faa96e8e146") : tx("k56562f9ecfa9"), done ? 'Undo2' : 'Check', 'solid grow')}</div>
  ${done ? btn('_tab:compare', tx("k85612ad445ac"), 'ChartLine', '') : ''}
 </div>`
}
function testTab() {
  const r = record()
  return `${heading(tx("k582cf6f74d60"))}
 <div class="split trial"><div class="stack">
 <section class="panel pad stack">
  ${tabs()}
  <div class="legendCaps"><span>${tx("kc4926f72e003")}</span>${r.checked ? `<span>${tx("k4a4d446e891c")}</span>` : ''}</div>
  <canvas id="analysis" aria-label="${tx("kb0de055852b9")}"></canvas>
  <div class="summaryGrid">${data(scene())
    .map(
      (a, i) =>
        `<button type="button" data-act="focus:${i}" ${style(i)}><span class="sid">${letter(i)}</span><span>${slot(scene(), r.checked ? turn(a) : r.marks[i])}</span></button>`,
    )
    .join('')}</div>
  ${r.checked ? `<div class="verdict">${tx("k4fd73c9d25a0")}　${answer(r.guess)}　/　${tx("k5c546209603b")}　<b>${answer(judge(data(scene())).winner)}</b></div>` : ''}
 </section>
 <details class="panel ruleBox" open><summary>${tx("k9393410c4588")}</summary><p>${explain()}</p><p class="note">${tx("kb49c692f4205")}</p></details>
 </div><aside class="panel pad" id="details">${detailed()}</aside></div>`
}

function table(index) {
  const p = sample(s, index),
    a = data(p),
    v = judge(a)
  return `<section class="panel pad stack results"><div class="between"><b>${timeRange(p)}</b><span class="baseline">${tx("kb90c97ec329b")} · ${answer(v.winner)}</span></div>
 <div class="tableGrid"><b>${tx("k59c9c6594aec")}</b><b>${tx("kd72639d8e623")}</b><b>${tx("k542712678f8f")}</b>${p.ids.map((k, i) => `<span ${style(i)}><b>${letter(i)}</b>　${site(k)}</span><span>${slot(p, v.turns[i])}</span><span>${change(v.deltas[i])}</span>`).join('')}</div>
 <canvas class="comparison" data-case="${index}" aria-label="${tx("k935ff71b2265")}"></canvas>
 </section>`
}
function compare() {
  return `${heading(tx("k1f41b0beb0e8"))}
 <div class="compareBar">${select(
   'other',
   tx("k0132dde29c60"),
   options().filter(([i]) => i !== s.c),
   s.b,
 )}
 ${btn('switch', tx("kdc8b1455c690"), 'RefreshCw', 'tinted')}</div>
 <div class="pair comparePanels">${table(s.c)}${table(s.b)}</div>
 <div class="panel pad evidence">
  <div class="stack"><h3>${tx("ke1dc5e77fd43")}</h3>
  <p>${tx("kcdf16c186e55")}</p>
  <p class="note">${tx("k60f84ad2656b")}</p></div>
  <div class="stack"><label class="field"><span>${tx("kd4f6c13bf64c")}</span><textarea id="note" rows="3" maxlength="600" placeholder="${tx("kefbda5978db3")}">${esc(s.note)}</textarea></label>
  ${btn('_export', tx("k58463b79e65e"), 'Download', 'solid')}</div>
 </div>`
}
function bars(c, w, h, p, print = false) {
  const values = judge(data(p)).deltas
  const size = print ? 20 : 12
  const mid = w * 0.5,
    scale = (w / 2 - size * 3) / 12
  for (const k of [-10, -5, 0, 5, 10]) {
    const x = mid + scale * k
    line(
      c,
      [
        [x, size * 1.75],
        [x, h - 1],
      ],
      k === 0 ? '#4f757b' : '#c7d5d5',
      k ? 1 : 1.65,
      k ? [3, 3] : [],
    )
    text(c, k + '°', x, size * 0.8, size, '#55737a', 580, 'center', 65)
  }
  for (const [i, v] of values.entries()) {
    const y = size * 2 + ((h - size * 2) * (i + 0.5)) / 3
    text(c, letter(i), 0, y, size * 1.09, inks[i], 780)
    if (v === null) {
      text(c, '—', mid + 16, y, size * 1.15, '#697f82', 700)
      continue
    }
    const dx = clamp(v, -12, 12) * scale
    box(c, mid + Math.min(dx, 0), y - size * 0.57, Math.max(2, Math.abs(dx)), size * 1.14, 4, inks[i])
    const edge = dx < 0 ? 'right' : 'left'
    if (print || w >= 360)
      text(
        c,
        change(v),
        mid + dx + (dx < 0 ? -5 : 5),
        y,
        size,
        inks[i],
        700,
        edge,
        Math.max(30, w / 2 - Math.abs(dx) - 6),
      )
  }
}
function assign(next) {
  const r = record()
  r.time = clamp(next, 0, 24)
  r.seen = Math.max(r.time, r.seen)
}
let halt = () => {},
  sync = () => {}
function playMap() {
  const canvas = $('#met'),
    chart = $('#line'),
    p = scene(),
    a = data(p),
    r = record()
  let id = 0,
    stepper,
    key,
    graphWidth,
    graphHeight,
    positions
  const frame = (stamp = 0) => {
    if (!canvas.isConnected || !key) return
    winds(fit(canvas), graphWidth, graphHeight, key, p, a, r.time, s.focus, reveal(), stamp)
  }
  let lastDraw = 0
  const animation = (t) => {
    if (!canvas.isConnected) return
    if (!document.hidden && t - lastDraw > 62) {
      lastDraw = t
      frame(t)
    }
    id = requestAnimationFrame(animation)
  }
  resize(canvas, () => {
    graphWidth = canvas.clientWidth
    graphHeight = canvas.clientHeight
    // Print styles and hidden panels can collapse just one axis. A zero
    // scale would also leave the graticule without a positive grid step.
    if (graphWidth < 1 || graphHeight < 1) {
      key = null
      return
    }
    key = universe(p, graphWidth, graphHeight, Math.min(2, devicePixelRatio || 1))
    frame()
  })
  if (!reduced()) id = requestAnimationFrame(animation)
  listen(canvas, 'click', (e) => {
    if (!key) return
    const [x, y] = coords(e, canvas)
    const distances = key.icons.map(([u, v]) => Math.hypot(x - u, y - v)),
      best = Math.min(...distances)
    if (best < key.radius * 1.6) {
      s.focus = distances.indexOf(best)
      sync()
    }
  })
  const paintLine = () => {
    if (chart.clientWidth < 1 || chart.clientHeight < 1) return
    positions = linear(
      fit(chart),
      chart.clientWidth,
      chart.clientHeight,
      p,
      a[s.focus],
      s.focus,
      r.time,
      r.seen,
    )
  }
  resize(chart, paintLine)
  const playState = () => {
    $('#play').innerHTML = icon(playing ? 'Pause' : 'Play')
    $('#play').setAttribute('aria-label', playing ? tx("k9019de5d4611") : tx("k5f3bc03224f1"))
  }
  const stop = () => {
    clearInterval(stepper)
    playing = false
    if (canvas.isConnected) playState()
  }
  const refresh = () => {
    const [d, v, g, t] = a[s.focus][r.time]
    $('#stamp').textContent = frameHeading()
    $('#timebar').value = r.time
    const prior = document.activeElement
    const active = prior?.closest('.stationList') ? prior.dataset.act : ''
    $('.stationList').innerHTML = readout()
    if (active) $('[data-act="' + active + '"]').focus({ preventScroll: true })
    $('#prediction').innerHTML = prediction()
    $('#focusTitle').textContent = title(p, s.focus, reveal())
    $('#sampleText').textContent = [
      atTime(p.start + r.time),
      dir(d),
      reading(a[s.focus][r.time]),
      tx("k52cab01d5c50") + (g == null ? '—' : g + ' km/h'),
      t == null ? '—' : temp(t) + 'C',
      valid(a[s.focus][r.time]) ? '' : tx("k69657e86803e"),
    ]
      .filter(Boolean)
      .join(' · ')
    paintLine()
    frame()
  }
  halt = stop
  sync = refresh
  listen($('#timebar'), 'input', (e) => {
    stop()
    assign(+e.target.value)
    refresh()
  })
  listen(chart, 'click', (e) => {
    if (!positions) return
    stop()
    assign(positions.pick(coords(e, chart)[0]))
    refresh()
  })
  listen($('#play'), 'click', () => {
    if (playing) {
      stop()
      return
    }
    if (r.time === 24) {
      assign(0)
      refresh()
    }
    playing = true
    playState()
    stepper = setInterval(() => {
      if (!document.hidden) {
        assign(r.time + 1)
        refresh()
        if (r.time === 24) stop()
      }
    }, 720)
  })
  cleanup(() => {
    stop()
    cancelAnimationFrame(id)
    sync = halt = () => {}
  })
  refresh()
}
function setMark(value) {
  const r = record()
  r.marks[s.focus] = value
  r.checked = false
  show()
}
function testMount() {
  const p = scene(),
    i = s.focus,
    a = data(p)[i],
    r = record()
  const t = $('#analysis')
  let graph
  resize(t, () => {
    graph = linear(fit(t), t.clientWidth, t.clientHeight, p, a, i, -1, 24, r.marks[i], r.checked)
  })
  listen(t, 'click', (e) => {
    const value = graph.pick(coords(e, t)[0])
    if (value < 3 || value > 22) {
      toast(
        tx("k395739fe49ac"),
      )
      return
    }
    setMark(value)
  })
  listen($('#mark'), 'change', (e) => setMark(+e.target.value))
}
function help() {
  return {
    intro: tx("kc3e71750f7ff"),
    steps: [
      [
        tx("k33c0fcfe4d9b"),
        tx("k1c957f8fe492"),
      ],
      [tx("k94bbc5d2f153"), explain()],
      [
        tx("k0ade5dbc1444"),
        tx("kad947de05431"),
      ],
    ],
    limit: tx("kc3d27a702aa5"),
    sources: [
      [
        '香港天文台 · 十分鐘平均風向、風速與陣風',
        'https://data.gov.hk/tc-data/dataset/hk-hko-rss-latest-ten-minute-wind-info',
      ],
      [
        '香港天文台 · 一分鐘平均氣溫',
        'https://data.gov.hk/tc-data/dataset/hk-hko-rss-latest-one-minute-mean-air-temp',
      ],
      ['香港天文台 · 測站資料', 'https://www.hko.gov.hk/en/cis/stn.htm'],
      ['地政總署 · 數碼地形模型', 'https://www.landsd.gov.hk/tc/spatial-data/open-data/kf_dtm.html'],
      ['DATA.GOV.HK · 使用條款', 'https://data.gov.hk/tc/terms-and-conditions'],
    ],
    credit:
      credit +
      ' · ' +
      tx("kbf04c099cc26"),
  }
}
function card() {
  const comparing = page() === 'compare',
    p = scene(),
    a = data(p),
    r = record(),
    v = judge(a),
    showing = r.checked || comparing
  const subjects = comparing ? [p, sample(s, s.b)] : [p]
  const rows = []
  for (const section of subjects) {
    const val = judge(data(section))
    if (comparing)
      rows.push([timeRange(section), tx("k325daed14f0d") + ' · ' + answer(val.winner)])
    section.ids.forEach((id, i) => {
      const list = [title(section, i, true)]
      const myTime = slot(section, r.marks[i])
      list.push(
        [
          comparing ? '' : tx("k91aae33140be") + myTime,
          showing ? tx("k1375ffaa7d49") + slot(section, val.turns[i]) : '',
          showing ? change(val.deltas[i]) : '',
        ]
          .filter(Boolean)
          .join('   /   '),
      )
      rows.push(list)
    })
  }
  return poster({
    heading: comparing ? tx("k53795762b350") : timeRange(p),
    tag: comparing
      ? '2026.01 · HKT · °C'
      : tx("k2f7f5e74235c") + answer(r.guess) + '　·　2026.01　/　HKT',
    color: '#066b69',
    back: '#eaf3ef',
    height: comparing ? 480 : 640,
    wide: true,
    art: (c, w, h) => {
      if (comparing) {
        subjects.forEach((item, i) => {
          c.save()
          c.translate((i * w) / 2 + 28, 0)
          text(c, timeRange(item), 0, 48, 27, '#123443', 760)
          c.translate(0, 86)
          bars(c, w / 2 - 66, h - 105, item, true)
          c.restore()
        })
      } else {
        const w1 = Math.floor(w * 0.51)
        const atlas = universe(p, w1, h, 1)
        c.save()
        c.beginPath()
        c.rect(0, 0, w1, h)
        c.clip()
        winds(c, w1, h, atlas, p, a, r.time, s.focus, true, 0, true)
        label(c, frameHeading(), 25, 33, '#091d31cc', '#fff', 22, 'left')
        c.restore()
        c.save()
        c.translate(w1 + 28, 0)
        text(c, title(p, s.focus, true), 0, 53, 29, inks[s.focus], 760)
        text(c, tx("kb3321e7f52d7"), 0, 102, 22, '#304752', 620)
        c.translate(0, 157)
        linear(
          c,
          w - w1 - 55,
          h - 199,
          p,
          a[s.focus],
          s.focus,
          r.time,
          page() === 'map' ? r.seen : 24,
          r.marks[s.focus],
          r.checked,
          true,
        )
        c.restore()
      }
    },
    rows,
    notes: [
      comparing && s.note,
      comparing
        ? tx("k90b2d10bc1a5")
        : explain(),
      tx("ke5644e5efb47"),
    ],
    credit: credit + ' · 2026-01 HKT · HKO ten-minute wind / one-minute mean temperature',
  })
}
run({
  start: 'map',
  icon: 'Wind',
  tabs: () => [
    ['map', tx("k730cf41f7e72"), 'Radio'],
    ['test', tx("k979cb1904aef"), 'Compass'],
    ['compare', tx("k749467b5a5dd"), 'ChartLine'],
  ],
  render: (k) => (k === 'map' ? mapTab() : k === 'test' ? testTab() : compare()),
  mount: (k) => {
    s.mode = k
    listen($('#case'), 'change', (e) => {
      selectCase(s, +e.target.value)
      show()
    })
    if (k === 'map') playMap()
    if (k === 'test') testMount()
    if (k === 'compare') {
      listen($('#other'), 'change', (e) => {
        selectCase(s, s.c, +e.target.value)
        show()
      })
      listen($('#note'), 'input', (e) => (s.note = e.target.value))
      for (const chart of $$('.comparison'))
        resize(chart, () =>
          bars(fit(chart), chart.clientWidth, chart.clientHeight, sample(s, +chart.dataset.case)),
        )
    }
  },
  action(a, arg) {
    const r = record()
    if (a === 'focus') {
      s.focus = +arg
      if (page() === 'map') sync()
      else show()
    }
    if (a === 'rule') {
      halt()
      modal(tx("k9393410c4588"), '<p>' + explain() + '</p>')
    }
    if (a === 'step') {
      halt()
      assign(r.time + Number(arg))
      sync()
    }
    if (a === 'names') {
      r.shown = !r.shown
      show()
    }
    if (a === 'guess') {
      if (r.seen <= 2) {
        r.guess = arg
        sync()
      }
    }
    if (a === 'edit') {
      halt()
      pickWindow()
    }
    if (a === 'use') {
      const start = (+$('#date').value - 1) * 144 + Number($('#time').value)
      const ids = [0, 1, 2].map((i) => Number($('#choice' + i).value))
      if (start + 24 >= 4464) {
        $('#caseError').textContent = tx("ka3901d54d0c4")
        return
      }
      if (new Set(ids).size !== 3) {
        $('#caseError').textContent = tx("kf97821e85df2")
        return
      }
      newWindow(s, start, ids)
      show('map', true)
    }
    if (a === 'switch') {
      selectCase(s, s.b)
      show()
    }
    if (a === 'check') {
      if (r.checked) {
        r.checked = false
        r.marks = [-3, -3, -3]
      } else {
        r.checked = true
        r.seen = 24
      }
      show()
    }
  },
  help,
  output: card,
  save: () => s,
  validate: clean,
  load: (v) => {
    s = v
    return s.mode
  },
  reset: () => {
    s = initial()
  },
})
