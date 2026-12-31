import type { Bounds } from '../controls/types'
import { useValue } from '../hooks/useValue'
import type { TimeBrushProps } from './types'

export function useTimeBrush(options: TimeBrushProps) {
  const { range, defaultRange, onRangeChange, ...props } = options
  const data = props.series
  const length = 'read' in data ? data.read.length : (data[0]?.values.length ?? 0)
  const [interval, change] = useValue<Bounds>(
    { value: range, defaultValue: defaultRange, onChange: onRangeChange },
    [0, Math.max(0, length - 1)],
  )
  const [start, end] = interval
  const slice = (items: readonly number[]) => items.slice(start, end + 1)
  const series =
    'read' in data
      ? { read: slice(data.read), write: slice(data.write) }
      : data.map((s) => ({ ...s, values: slice(s.values) }))

  return {
    length,
    interval,
    change,
    chart: { ...props, series, labels: props.labels?.slice(start, end + 1) },
  }
}
