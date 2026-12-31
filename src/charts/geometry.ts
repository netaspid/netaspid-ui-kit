import type { Series } from './types'

export const palette = [
  'var(--ui-color-accent)',
  'var(--ui-color-danger)',
  'var(--ui-color-success,teal)',
  'var(--ui-color-warning,orange)',
]

export const ink = (i: number) => palette[i % palette.length]

export function point(index: number, total: number, radius: number) {
  const angle = (2 * Math.PI * index) / total
  return [180 + radius * Math.sin(angle), 90 - radius * Math.cos(angle)]
}

export function geometry(data: readonly Series[], min?: number, max?: number) {
  const n = data[0].values.length
  const values = data.flatMap((s) => s.values)
  const low = min ?? values.reduce((a, b) => Math.min(a, b), 0)
  const high = max ?? values.reduce((a, b) => Math.max(a, b), 0)
  const span = high - low || 1
  const x = (i: number) => 20 + ((i + 0.5) * 320) / n
  const y = (value: number) => 160 - (140 * (value - low)) / span
  const rows = data.map((s, i) => ({ ...s, color: s.color ?? ink(i) }))
  return { baseline: y(Math.min(high, Math.max(low, 0))), rows, low, high, x, y, n, width: 320 / n }
}
