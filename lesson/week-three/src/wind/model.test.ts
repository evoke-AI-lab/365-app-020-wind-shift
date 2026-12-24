import { test, expect } from 'vitest'
// @ts-expect-error Editable wind investigation
import * as model from './model.js'
const {
  angle,
  turn,
  mean,
  base,
  judge,
  lead,
  delta,
  initial,
  clean,
  selectCase,
  atTime,
  period,
  valid,
  check,
  locateLabels,
} = model

const row = (direction: number, speed = 12, t = 170) => [direction, speed, 17, t]
test('bearing difference wraps at north and wind FROM is measured in 45 degree sectors', () => {
  expect(angle(7, 0)).toBe(1)
  expect(angle(7, 1)).toBe(2)
  expect(angle(2, 6)).toBe(4)
})
test('missing, variable, calm and weak readings do not vote', () => {
  for (const dir of [8, 9, 10]) expect(valid(row(dir))).toBe(false)
  expect(valid(row(3, 4))).toBe(false)
  expect(valid(row(3, 5))).toBe(true)
  expect(valid([1, null, 0, 90])).toBe(false)
  expect(base([row(1), row(0), row(7)])).toBeNull()
  expect(base([row(7), row(0), row(7)])).toBe(7)
})
test('a persistent 90-degree shift is dated at the first confirmed sample, not its confirmation', () => {
  const a = [0, 0, 1, 7, 0, 3, 2, 2].map((d) => row(d))
  expect(turn(a)).toBe(5)
  expect(turn(a.slice(0, 7))).toBe(-1)
  expect(turn([0, 0, 1, 2, 4, 2].map((d) => row(d)))).toBe(-1)
  expect(turn([0, 10, 0, 3, 2, 2].map((d) => row(d)))).toBe(-2)
  expect(turn([0, 0, 1, 2, 10, 2, 2, 3].map((d) => row(d)))).toBe(5)
  expect(turn([0, 0, 1, 6, 7, 6].map((d) => row(d)))).toBe(-1)
  expect(check(a, 3)).toBe('angle')
})
test('ties, absent turns and unknown reference are different conclusions', () => {
  expect(lead([4, 4, 8])).toBe('tie')
  expect(lead([-1, -1, -1])).toBe('none')
  expect(lead([-2, -1, 5])).toBe('unknown')
  expect(lead([-1, 6, 7])).toBe('1')
  expect(lead([12, -1, 3])).toBe('2')
})
test('compare three temperatures, preserve gaps and avoid negative zero', () => {
  expect(mean([row(0), row(1), row(2)])).toBe(17)
  const a = [0, 0, 0, 2, 2, 2].map((d, i) => row(d, 15, i >= 3 ? 195 : 170))
  expect(delta(a, 3)).toBe(2.5)
  expect(delta([...a.slice(0, 5), [2, 15, 12, null]], 3)).toBeNull()
  expect(delta(a, -1)).toBeNull()
})
test('local time across midnight uses Hong Kong calendar days', () => {
  expect(atTime(142)).toBe('23:40')
  expect(atTime(145)).toBe('00:10')
  expect(period(144)).toBe(2)
})
test('independent responses for each window with exact re-opening', () => {
  const s = initial()
  s.records[0].guess = '2'
  selectCase(s, 1)
  expect(s.records[1].guess).toBe('')
  expect(clean(s)).toEqual(s)
  expect(clean({ ...s, c: 25 })).toBeNull()
  expect(clean({ ...s, records: [] })).toBeNull()
  expect(clean({ ...s, custom: { start: 4500, ids: [0, 1, 2] } })).toBeNull()
  expect(clean({ ...s, custom: { start: 120, ids: [0, 0, 2] } })).toBeNull()
  expect(clean({ ...s, note: 'x'.repeat(601) })).toBeNull()
})
test('the markers remain distinct on a phone with nearby stations', () => {
  const a = locateLabels(
    [
      [118, 148],
      [119, 149],
      [111, 144],
    ],
    282,
    300,
    23,
  )
  for (const [i, [x, y]] of a.entries()) {
    expect(x).toBeGreaterThanOrEqual(23)
    expect(y).toBeGreaterThanOrEqual(23)
    for (const [xx, yy] of a.slice(i + 1)) expect(Math.hypot(x - xx, y - yy)).toBeGreaterThan(46)
  }
})

test('written comparison stays attached to the two selected observation windows', () => {
  const s = initial()
  s.note = 'Two days'
  selectCase(s, 2)
  expect(s.note).toBe('')
  selectCase(s, 0)
  expect(s.note).toBe('Two days')
  expect(clean(s)).toEqual(s)
})
