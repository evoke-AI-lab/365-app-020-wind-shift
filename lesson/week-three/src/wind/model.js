// Directions count clockwise from N in eighths of a turn. Codes 8, 9 and 10
// denote calm, variable and unavailable. Temperatures are tenths of a degree.
export const span = 24
export const period = (t) => Math.floor(t / 144) + 1
const pad = (n) => String(n).padStart(2, '0')
export const atTime = (t) => pad(Math.floor(t / 6) % 24) + ':' + pad((t % 6) * 10)
export const angle = (a, b) => Math.min(Math.abs(a - b), 8 - Math.abs(a - b))
export const valid = (r) =>
  !!r && Number.isInteger(r[0]) && r[0] >= 0 && r[0] < 8 && Number.isFinite(r[1]) && r[1] >= 5
export function base(a) {
  const start = a.slice(0, 3)
  if (start.length < 3 || !start.every(valid)) return null
  const [x, y, z] = start.map((r) => r[0])
  return x === y || x === z ? x : y === z ? y : null
}
export function check(a, i) {
  const ref = base(a)
  if (ref === null) return 'unknown'
  if (i < 3 || i + 2 >= a.length) return 'incomplete'
  const triple = a.slice(i, i + 3)
  if (!triple.every(valid)) return 'gap'
  if (!triple.every((r) => angle(r[0], ref) >= 2)) return 'angle'
  if (triple.some((p) => triple.some((q) => angle(p[0], q[0]) > 1))) return 'scatter'
  return 'ok'
}
export function turn(a) {
  if (base(a) === null) return -2
  for (let j = 3; j < a.length - 2; j++) if (check(a, j) === 'ok') return j
  return -1
}
export function mean(triple) {
  if (triple.length !== 3 || !triple.every((r) => Number.isFinite(r?.[3]))) return null
  return triple.reduce((n, r) => n + r[3], 0) / 30
}
export function delta(a, i) {
  if (i < 3) return null
  const before = mean(a.slice(0, 3)),
    after = mean(a.slice(i, i + 3))
  return before === null || after === null ? null : Math.round((after - before) * 10) / 10 || 0
}
export function lead(times) {
  if (times.some((t) => t === -2)) return 'unknown'
  const first = Math.min(...times.filter((n) => n >= 3))
  return !Number.isFinite(first)
    ? 'none'
    : times.filter((n) => n === first).length > 1
      ? 'tie'
      : String(times.indexOf(first))
}
export function judge(series) {
  const turns = series.map(turn)
  return { turns, winner: lead(turns), deltas: series.map((a, i) => delta(a, turns[i])) }
}
function scene(d, h, ids) {
  return { start: (d - 1) * 144 + h * 6, ids }
}
export const scenes = [
  scene(24, 16, [2, 1, 8]),
  scene(11, 10, [0, 2, 4]),
  scene(7, 17, [0, 2, 4]),
  scene(9, 11, [1, 5, 2]),
  scene(20, 6, [10, 13, 0]),
  scene(1, 19, [10, 6, 15]),
  scene(27, 13, [6, 7, 3]),
  scene(11, 17, [2, 4, 10]),
]
export function empty() {
  return { guess: '', marks: [-3, -3, -3], time: 2, seen: 2, checked: false, shown: false }
}
export function initial() {
  return {
    c: 0,
    b: 1,
    custom: scene(8, 16, [2, 3, 8]),
    records: Array.from({ length: scenes.length + 1 }, empty),
    mode: 'map',
    focus: 0,
    note: '',
    notes: {},
  }
}
export const sample = (s, index = s.c) => scenes[index] || s.custom
export const current = (s) => s.records[s.c]
const pair = (a, b) => Math.min(a, b) + '-' + Math.max(a, b)
export function selectCase(s, i, j = i === s.b ? s.c : s.b) {
  const old = pair(s.c, s.b),
    key = pair(i, j)
  if (s.note) s.notes[old] = s.note
  else delete s.notes[old]
  s.c = i
  s.b = j
  s.focus = 0
  s.note = s.notes[key] || ''
  delete s.notes[key]
}
export function newWindow(s, start, ids) {
  const own = scenes.length
  selectCase(s, own)
  s.custom = { start, ids }
  s.records[own] = empty()
  s.note = ''
  for (const k of Object.keys(s.notes)) if (k.endsWith('-' + own)) delete s.notes[k]
}
const integer = (v, a, b) => Number.isInteger(v) && v >= a && v <= b
function record(r) {
  if (
    !r ||
    !['', '0', '1', '2', 'none', 'tie', 'unknown'].includes(r.guess) ||
    !integer(r.time, 0, 24) ||
    !integer(r.seen, Math.max(2, r.time), 24)
  )
    return null
  if (typeof r.checked !== 'boolean' || typeof r.shown !== 'boolean') return null
  if (
    !Array.isArray(r.marks) ||
    r.marks.length !== 3 ||
    !r.marks.every((n) => integer(n, -3, -1) || integer(n, 3, 22))
  )
    return null
  if (r.checked && r.seen !== 24) return null
  return {
    guess: r.guess,
    marks: r.marks.slice(),
    time: r.time,
    seen: r.seen,
    checked: r.checked,
    shown: r.shown,
  }
}
export function clean(x) {
  if (
    !x ||
    !integer(x.c, 0, scenes.length) ||
    !integer(x.b, 0, scenes.length) ||
    x.b === x.c ||
    !integer(x.focus, 0, 2) ||
    !['map', 'test', 'compare'].includes(x.mode)
  )
    return null
  if (
    typeof x.note !== 'string' ||
    x.note.length > 600 ||
    !x.custom ||
    !integer(x.custom.start, 0, 4464 - 25)
  )
    return null
  const ids = x.custom.ids
  if (
    !Array.isArray(ids) ||
    ids.length !== 3 ||
    new Set(ids).size !== 3 ||
    !ids.every((id) => integer(id, 0, 15))
  )
    return null
  if (!Array.isArray(x.records) || x.records.length !== scenes.length + 1) return null
  if (!x.notes || typeof x.notes !== 'object' || Array.isArray(x.notes)) return null
  const notes = {}
  for (const [k, v] of Object.entries(x.notes)) {
    if (
      !/^[0-7]-[1-8]$/.test(k) ||
      k[0] >= k[2] ||
      pair(x.c, x.b) === k ||
      typeof v !== 'string' ||
      v.length > 600
    )
      return null
    notes[k] = v
  }
  const records = x.records.map(record)
  if (records.some((r) => !r)) return null
  return {
    c: x.c,
    b: x.b,
    mode: x.mode,
    focus: x.focus,
    note: x.note,
    notes,
    custom: { start: x.custom.start, ids: ids.slice() },
    records,
  }
}
// Greedily position station markers around their grid coordinates. A leader
// line still points to the true location if the symbols would overlap.
export function locateLabels(points, w, h, r) {
  const placed = []
  for (const [x, y] of points) {
    let pos = null
    outer: for (let j = 0; j < 13; j++) {
      for (let k = 0; k < 16; k++) {
        const angle = (k * Math.PI) / 8
        const xx = Math.max(r, Math.min(w - r, x + j * r * 0.55 * Math.cos(angle)))
        const yy = Math.max(r, Math.min(h - r, y + j * r * 0.55 * Math.sin(angle)))
        if (placed.every(([ax, ay]) => Math.hypot(ax - xx, ay - yy) > r * 2 + 3)) {
          pos = [xx, yy]
          break outer
        }
      }
    }
    placed.push(pos || [x, y])
  }
  return placed
}
