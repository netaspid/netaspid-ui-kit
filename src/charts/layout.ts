import type { Plot } from './types'
export function stream({ rows, n, x }: Plot, center: boolean) {
  const sums = Array.from({ length: n }, (_, i) => rows.reduce((s, row) => s + Math.abs(row.values[i]), 0))
  const max = Math.max(...sums) || 1
  const offset = sums.map((sum) => (center ? 90 + (70 * sum) / max : 160))
  return rows.map(({ name, values, color }) => {
    const starts = offset.map((y, i) => [x(i), y])
    const ends = values.map((v, i) => [x(i), (offset[i] -= (Math.abs(v) * 140) / max)])
    return { name, color, points: [...starts, ...ends.reverse()].join(' ') }
  })
}

export function hexagons({ rows, x, y, active }: Plot) {
  const radius = 7
  const step = Math.sqrt(3) * radius
  const bins = new Map<string, { cx: number; cy: number; count: number; selected: boolean }>()
  for (const row of rows)
    row.values.forEach((value, i) => {
      const px = x(i) - 20,
        py = y(value) - 20
      const base = Math.floor(py / (1.5 * radius))
      function center(line: number) {
        const offset = (line % 2) / 2
        const cx = (Math.round(px / step - offset) + offset) * step
        const cy = line * 1.5 * radius
        return { cx: cx + 20, cy: cy + 20, distance: Math.hypot(cx - px, cy - py) }
      }
      const a = center(base),
        b = center(base + 1)
      const { cx, cy } = a.distance <= b.distance ? a : b
      const key = cx + ',' + cy
      const bin = bins.get(key) ?? { cx, cy, count: 0, selected: false }
      bin.count++
      if (i === active) bin.selected = true
      bins.set(key, bin)
    })
  const peak = Array.from(bins.values()).reduce((max, b) => Math.max(max, b.count), 1)

  return Array.from(bins, ([key, { cx, cy, count, selected }]) => ({
    key,
    count,
    selected,
    fill: rows[0].color,
    fillOpacity: 0.15 + (0.85 * count) / peak,
    points: Array.from({ length: 6 }, (_, i) => [
      cx + radius * Math.sin((Math.PI * i) / 3),
      cy + radius * Math.cos((Math.PI * i) / 3),
    ]).join(' '),
  }))
}

export function segments(values: readonly number[], extent: number) {
  const total = values.reduce((sum, v) => sum + v, 0) || 1
  let offset = 0
  return values.map((value) => {
    const start = offset
    const length = (extent * value) / total
    offset += length
    return { start, length, end: offset }
  })
}

export function waffle({ rows }: Plot) {
  const parts = segments(rows[0].values.map(Math.abs), 100)
  return Array.from({ length: 100 }, (_, i) => parts.findIndex(({ end }) => end > i + 0.5))
}

export function treemap({ rows }: Plot) {
  const sums = rows.map((s) => s.values.reduce((total, x) => total + Math.abs(x), 0))
  return segments(sums, 320).map(({ start: x, length: width }, j) => ({
    name: rows[j].name,
    cells: segments(rows[j].values.map(Math.abs), 160).map(({ start: y, length: height }) => ({
      x: x + 20,
      y: y + 10,
      width,
      height,
    })),
  }))
}
