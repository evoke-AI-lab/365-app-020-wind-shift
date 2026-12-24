import raw from '../../data/observations.deflate'
import heights from '../../data/hills.deflate'
import { unzlibSync, strFromU8 } from 'fflate'
import { surface, line, dot, text, box, mono, shape, label, lerp, rand } from '../shared/art.js'
import { clamp, tx, en } from '../shared/ui.js'
import { atTime, period, valid, locateLabels, base, turn, check, delta, judge } from './model.js'
const bytes = (x) => unzlibSync(Uint8Array.from(atob(x), (s) => s.charCodeAt(0)))
export const sites = JSON.parse(strFromU8(bytes(raw)))
export const data = (scene) => scene.ids.map((k) => sites[k].data.slice(scene.start, scene.start + 25))
export const forecast = ['#ffbb69', '#79ebdc', '#e8b1fd']
export const inks = ['#9a5103', '#047169', '#813b9e']
export const letter = (i) => 'ABC'[i]
export const site = (i) => (en() ? sites[i].en : sites[i].zh)
export const title = (p, i, reveal) => letter(i) + (reveal ? ' · ' + site(p.ids[i]) : '')
export const temp = (v) => (v == null ? '—' : (v / 10).toFixed(1) + '°')
export const change = (v) => (v == null ? '—' : (v > 0 ? '+' : '') + v.toFixed(1) + ' °C')
export const dir = (x) =>
  (en()
    ? ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW', 'Calm', 'Variable', 'N/A']
    : ['北', '東北', '東', '東南', '南', '西南', '西', '西北', '靜風', '不定', '缺測'])[x] || '—'
export const timeRange = (p) =>
  tx("kc5a7f89296f4") +
  period(p.start) +
  tx("kb240ed61fc51") +
  '　' +
  atTime(p.start) +
  ' – ' +
  (period(p.start + 24) !== period(p.start) ? tx("kb85bb61f48a6") : '') +
  atTime(p.start + 24)
export const slot = (p, i) =>
  i === -1
    ? tx("kfef9448367b6")
    : i === -2
      ? tx("kc5f759b40597")
      : i < 0
        ? tx("kf1a1d156d0b2")
        : atTime(p.start + i)
export const answer = (v) =>
  ({
    none: tx("k6c768e832132"),
    tie: tx("k9bbe67ddad00"),
    unknown: tx("kc5f759b40597"),
    '': tx("ka762973f65fa"),
  })[v] || letter(+v)
const deep = '#0c2538',
  water = '#092235'
let shore
function terrain() {
  if (shore) return shore
  const raw = bytes(heights)
  const a = new Int16Array(raw.buffer, raw.byteOffset, raw.byteLength / 2)
  const w = 1417,
    h = 1067,
    b = surface(w, h),
    c = b.getContext('2d')
  const img = c.createImageData(w, h),
    d = img.data
  const distance = new Float32Array(a.length).fill(150)
  for (let i = 0; i < a.length; i++) {
    if (a[i] > 0) {
      distance[i] = 0
      continue
    }
    distance[i] = Math.min(
      150,
      i % w ? distance[i - 1] + 1 : 150,
      i >= w ? distance[i - w] + 1 : 150,
      i > w ? distance[i - w - 1] + 1.414 : 150,
    )
  }
  for (let i = a.length - 1; i >= 0; i--)
    distance[i] = Math.min(
      distance[i],
      i % w < w - 1 ? distance[i + 1] + 1 : 150,
      i + w < a.length ? distance[i + w] + 1 : 150,
      i + w + 1 < a.length ? distance[i + w + 1] + 1.414 : 150,
    )
  const palette = [
    [0, 104, 157, 149],
    [30, 85, 152, 126],
    [125, 63, 132, 100],
    [280, 75, 140, 96],
    [470, 143, 171, 113],
    [690, 202, 197, 145],
    [980, 255, 241, 208],
  ]
  const noise = rand(173)
  for (let j = 0; j < a.length; j++) {
    const i = j * 4,
      alt = a[j]
    d[i + 3] = 255
    if (alt <= 0) {
      const f = distance[j]
      const z = Math.exp(-f * 0.045) + 0.28 * Math.exp(-f * 0.22)
      const n = noise() * 2.8
      d[i] = 9 + 8 * z + n
      d[i + 1] = 33 + 51 * z + n
      d[i + 2] = 55 + 50 * z + n
      continue
    }
    const dx = ((a[j + 1] || 0) - (a[j - 1] || 0)) * 0.011
    const dy = ((a[j + w] || 0) - (a[j - w] || 0)) * 0.011
    const light = (0.65 - 0.61 * dx - 0.51 * dy) / Math.sqrt(dx * dx + dy * dy + 1)
    const shade = clamp((light - 0.68) * 0.98, -0.65, 0.62) + noise() * 0.055
    let k = 1
    while (k < palette.length - 1 && palette[k][0] < alt) k++
    const low = palette[k - 1],
      high = palette[k],
      z = (alt - low[0]) / (high[0] - low[0])
    const coast = !a[j - 1] || !a[j + 1] || !a[j - w] || !a[j + w] ? 26 : 0
    for (let f = 0; f < 3; f++) d[i + f] = lerp(low[f + 1], high[f + 1], z) * (1 + shade) + coast
  }
  c.putImageData(img, 0, 0)
  shore = b
  return shore
}
function arrow(c, x, y, angle, length, color, weight = 2) {
  const a = (angle * Math.PI) / 4
  const dx = -Math.sin(a),
    dy = Math.cos(a)
  const u = x - (dx * length) / 2,
    v = y - (dy * length) / 2
  const ex = x + (dx * length) / 2,
    ey = y + (dy * length) / 2
  const h = length * 0.34
  line(
    c,
    [
      [u, v],
      [ex, ey],
    ],
    color,
    weight,
  )
  line(
    c,
    [
      [ex - dx * h + dy * h * 0.73, ey - dy * h - dx * h * 0.73],
      [ex, ey],
      [ex - dx * h - dy * h * 0.73, ey - dy * h + dx * h * 0.73],
    ],
    color,
    weight,
  )
}
export function backdrop(c, w, h) {
  c.fillStyle = water
  c.fillRect(0, 0, w, h)
  // A single equal scale in Hong Kong 1980 Grid, covering all lesson stations.
  const k = Math.min(w / 56400, h / 46200),
    ox = w / 2 - (830000 - 800000) * k,
    oy = h / 2 - (848000 - 824000) * k
  c.drawImage(terrain(), ox, oy, 1417 * 45 * k, 1067 * 45 * k)
  for (let x = ox; x < w; x += k * 10000)
    line(
      c,
      [
        [x, 0],
        [x, h],
      ],
      '#f6f3dd1b',
      1,
      [2, 5],
    )
  for (let y = oy; y < h; y += k * 10000)
    line(
      c,
      [
        [0, y],
        [w, y],
      ],
      '#f6f3dd1b',
      1,
      [2, 5],
    )
  const gradient = c.createRadialGradient(
    w * 0.48,
    h * 0.5,
    Math.min(w, h) * 0.2,
    w * 0.5,
    h * 0.5,
    Math.max(w, h) * 0.66,
  )
  gradient.addColorStop(0, '#031d2415')
  gradient.addColorStop(1, '#05172584')
  c.fillStyle = gradient
  c.fillRect(0, 0, w, h)
  const scale = k * 10000
  line(
    c,
    [
      [16, h - 22],
      [16, h - 16],
      [16 + scale, h - 16],
      [16 + scale, h - 22],
    ],
    '#e9f2ea',
    2,
  )
  text(c, '10 km', 17, h - 32, 12, '#fff', 600, 'left', 100, mono)
  arrow(c, w - 28, 31, 4, 25, '#fff', 2)
  text(c, 'N', w - 28, 55, 13, '#fff', 680, 'center', 100, mono)
  return ([east, north]) => [ox + (east - 800000) * k, oy + (848000 - north) * k]
}
export function universe(scene, vw, vh, ratio) {
  const layer = surface(vw * ratio, vh * ratio),
    c = layer.getContext('2d')
  c.scale(ratio, ratio)
  const project = backdrop(c, vw, vh)
  const locations = scene.ids.map((idx) => project(sites[idx].point))
  const radius = clamp(Math.min(vw, vh) * 0.071, 22, 37)
  const icons = locateLabels(locations, vw, vh, radius + 5)
  return { layer, locations, icons, radius }
}
export function winds(c, w, h, base, scene, track, t, focus, shown, now = 0, print = false) {
  const { icons, locations, layer, radius: r } = base
  c.drawImage(layer, 0, 0, w, h)
  icons.forEach(([x, y], i) => {
    const [angle, speed, g, tempAt] = track[i][t]
    const val = forecast[i],
      selected = focus === i
    const [px, py] = locations[i]
    if (Math.hypot(px - x, py - y) > 2) {
      line(
        c,
        [
          [x, y],
          [px, py],
        ],
        '#061e2c',
        4,
      )
      line(
        c,
        [
          [x, y],
          [px, py],
        ],
        val,
        2,
      )
      dot(c, px, py, 4, val)
    }
    if (valid(track[i][t])) {
      c.save()
      c.translate(x, y)
      c.rotate((angle * Math.PI) / 4)
      const rate = (Math.min(70, speed) + 4) / 68
      for (let j = -3; j <= 3; j++) {
        const a = j * r * 0.39
        const offset = (((now * 0.003 * rate + j * 7.39) % 1) + 1) % 1
        for (const k of [-1, 1]) {
          const u = k * (r * 1.16 + offset * r * 0.88)
          const strength = 1 - Math.abs(j) / 7
          c.globalAlpha = strength * (0.7 - offset * 0.38)
          line(
            c,
            [
              [a, u - 4],
              [a, u + Math.max(4, r * rate * 1.4)],
            ],
            val,
            Math.max(1.2, r * 0.06),
          )
        }
      }
      c.restore()
    }
    c.save()
    c.shadowBlur = 12
    c.shadowColor = '#00192899'
    dot(c, x, y, r, '#061d31ed', val, selected ? 3.4 : 1.7)
    c.restore()
    if (selected) dot(c, x, y, r + 5, '#0000', val + 'aa', 1.5)
    for (let k = 0; k < 8; k++) {
      const a = (k * Math.PI) / 4
      line(
        c,
        [
          [x + (r - 5) * Math.sin(a), y - (r - 5) * Math.cos(a)],
          [x + (r - 2) * Math.sin(a), y - (r - 2) * Math.cos(a)],
        ],
        val + 'aa',
        1.4,
      )
    }
    if (angle < 8) arrow(c, x, y, angle, r * 1.19, val, r * 0.11)
    else text(c, angle === 8 ? '○' : angle === 9 ? '↔' : '—', x, y, r * 0.75, val, 650, 'center')
    dot(c, x - r * 0.76, y - r * 0.76, r * 0.41, val, deep, 1.5)
    text(c, letter(i), x - r * 0.76, y - r * 0.76, r * 0.52, deep, 780, 'center', 40, mono)
    if ((shown && w >= 490) || print) {
      const name = site(scene.ids[i]) + '  ' + temp(tempAt)
      const oy = y + r + 30 < h ? y + r + 20 : y - r - 21
      const size = print ? 18 : 13
      const span = en() ? 105 : 69
      const width = clamp(x, span, w - span)
      const overlap = icons.some(
        ([x1, y1], j) => j !== i && Math.abs(x1 - width) < span + r && Math.abs(oy - y1) < r + 16,
      )
      if (!overlap) label(c, name, width, oy, '#082034ee', '#fff', size)
    }
  })
}
export function linear(c, w, h, scene, arr, focus, t, seen, mark, checked, print = false) {
  const left = print ? 72 : w < 400 ? 35 : 50,
    right = w - (print ? 24 : 14),
    n = right - left
  const top = print ? 52 : 32,
    bottom = h - (print ? 66 : 47)
  const size = print ? 18 : w < 370 ? 10 : 12
  const X = (i) => left + ((i + 0.5) * n) / 25
  const temps = arr
    .slice(0, seen + 1)
    .filter((r) => r[3] !== null)
    .map((r) => r[3] / 10)
  const low = temps.length ? Math.floor(Math.min(...temps)) - 1 : 0,
    high = temps.length ? Math.ceil(Math.max(...temps)) + 1 : 1
  const Y = (v) => top + ((bottom - top) * (high - v)) / (high - low)
  const color = inks[focus],
    unit = n / 25
  c.fillStyle = '#f6f8f6'
  c.fillRect(0, 0, w, h)
  text(c, tx("k84c5244c9869") + ' °C', left, top - size * 1.65, size, '#41676c', 660)
  if (seen < 24) box(c, X(seen) + unit * 0.5, top, (24 - seen) * unit, bottom - top, 0, '#dfe9e8')
  const first = turn(arr)
  if (checked && first >= 0) box(c, X(first) - unit / 2, top, unit * 3, bottom - top, 4, '#97d8bc88')
  if (mark !== undefined && mark >= 3)
    box(c, X(mark) - unit / 2, top, unit * 3, bottom - top, 3, '#fdd76b55', '#bd7910', 1.8)
  for (const v of [low, (low + high) / 2, high]) {
    line(
      c,
      [
        [left, Y(v)],
        [right, Y(v)],
      ],
      '#c4d7d5',
      1,
      [4, 4],
    )
    if (temps.length) text(c, v + '', left - 6, Y(v), size, '#455b60', 590, 'right', 52, mono)
  }
  if (t >= 0)
    line(
      c,
      [
        [X(t), top - 9],
        [X(t), bottom + size * 1.9],
      ],
      deep + '9f',
      1.6,
    )
  for (let j = 0; j < 25; j++) {
    const x = X(j),
      a = arr[j],
      raw = a[3]
    if (j % 6 === 0) text(c, atTime(scene.start + j), x, h - size, size, '#466164', 640, 'center', 72, mono)
    if (j > seen) continue
    if (raw !== null) {
      if (j > 0 && arr[j - 1][3] !== null)
        line(
          c,
          [
            [X(j - 1), Y(arr[j - 1][3] / 10)],
            [x, Y(raw / 10)],
          ],
          color,
          print ? 4 : 2.6,
        )
      dot(c, x, Y(raw / 10), j === t ? 5 : print ? 3.5 : 2.4, color)
    }
    if (valid(a))
      arrow(
        c,
        x,
        bottom + size * 1.25,
        a[0],
        Math.min(unit * 0.78, size * 1.12),
        deep,
        print ? 2.6 : w < 400 ? 1.32 : 1.85,
      )
    else text(c, '·', x, bottom + size * 1.25, size * 1.4, '#809397', 650, 'center')
  }
  return { pick: (x) => clamp(Math.floor((x - left) / unit), 0, 24) }
}
