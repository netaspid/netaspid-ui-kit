import type { Plot, Series } from './types'

export const nonnegative = (rows: readonly Series[]) => rows.every((s) => s.values.every((v) => v >= 0))
export const fourSeries = (rows: readonly Series[]) => rows.length === 4
export const twoSeries = (rows: readonly Series[]) => rows.length === 2
export const paired = (rows: readonly Series[]) => rows.length >= 2

export function density(values: readonly number[], low: number, high: number) {
  const bandwidth = (high - low || 1) / 14
  const bins = Array.from({ length: 64 }, (_, i) => {
    const value = low + ((high - low) * i) / 63
    return values.reduce((sum, v) => sum + Math.exp(-0.5 * ((v - value) / bandwidth) ** 2), 0)
  })
  const peak = Math.max(...bins) || 1
  return bins.map((b) => b / peak)
}

export function histogram({ rows, low, high, n }: Plot, requested?: number) {
  const count = Math.max(1, Math.min(200, Math.floor(requested ?? Math.ceil(Math.sqrt(n)))))
  const histograms = rows.map(({ values }) => {
    const bins: number[] = Array(count).fill(0)
    values.forEach(
      (v) => bins[Math.max(0, Math.min(count - 1, Math.floor(((v - low) * count) / (high - low || 1))))]++,
    )
    return bins
  })
  const maximum = Math.max(1, ...histograms.flat())

  return { count, histograms, maximum }
}

export function quantileScale(values: readonly number[], y: Plot['y']) {
  const sorted = [...values].sort((a, b) => a - b)
  return (p: number) => y(sorted[Math.floor((values.length - 1) * p)])
}

export function pareto({ rows, x }: Plot) {
  const values = [...rows[0].values].sort((a, b) => b - a)
  const sum = values.reduce((s, v) => s + v, 0) || 1
  let cumulative = 0
  const points = values.map((v, i) => [x(i), 160 - (140 * (cumulative += v)) / sum]).join(' ')
  return { values, points }
}

export function rankPoints({ rows, x }: Plot, values: readonly number[]) {
  return values.map((v, i) => [
    x(i),
    20 + (140 * rows.filter((row) => row.values[i] > v).length) / Math.max(1, rows.length - 1),
  ])
}
