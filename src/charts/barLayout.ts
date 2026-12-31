import { ink } from './geometry'
import type { Plot } from './types'

function barScale({ width, x }: Plot, min: number, max: number) {
  const y = (v: number) => 160 - (140 * (v - min)) / (max - min || 1)
  return (i: number, start: number, end: number, fill: string) => ({
    x: x(i) - width * 0.4,
    width: width * 0.8,
    y: Math.min(y(start), y(end)),
    height: Math.abs(y(start) - y(end)),
    fill,
  })
}

export function stacked(model: Plot) {
  const { rows } = model
  const totals = rows[0].values.map((_, i) => rows.map((s) => s.values[i]))
  const min = Math.min(0, ...totals.map((vs) => vs.reduce((s, v) => s + Math.min(v, 0), 0)))
  const max = Math.max(0, ...totals.map((vs) => vs.reduce((s, v) => s + Math.max(v, 0), 0)))

  const bar = barScale(model, min, max)
  return totals.map((vs, i) => {
    let positive = 0,
      negative = 0
    return vs.map((v, j) => {
      const start = v < 0 ? negative : positive
      if (v < 0) negative += v
      else positive += v
      return bar(i, start, start + v, rows[j].color)
    })
  })
}

export function waterfall(model: Plot) {
  let total = 0
  const sums = model.rows[0].values.map((v) => (total += v))
  const bar = barScale(model, Math.min(0, ...sums), Math.max(0, ...sums))
  return sums.map((v, i) => {
    const start = sums[i - 1] ?? 0
    return bar(i, start, v, ink(v >= start ? 0 : 1))
  })
}

export function funnel({ rows, n }: Plot) {
  const values = rows[0].values.map(Math.abs)
  const max = Math.max(...values) || 1
  return values.map((value, i) => {
    const w = (value / max) * 150,
      next = ((values[i + 1] ?? value) / max) * 150
    const top = 10 + (i * 160) / n,
      bottom = top + 160 / n

    return [
      [180 - w, top],
      [180 + w, top],
      [180 + next, bottom],
      [180 - next, bottom],
    ].join(' ')
  })
}
