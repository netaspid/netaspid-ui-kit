import { useState } from 'react'
import { useValue } from '../hooks/useValue'
import { useLocale } from '../locale/useLocale'
import { geometry, ink } from './geometry'
import type { ChartFrameProps, ChartProps, Series } from './types'

export function useChart(props: ChartProps, validate: ChartFrameProps['validate']) {
  const { translate: t, locale } = useLocale()
  const { series, labels, minimum, maximum } = props
  const data =
    'read' in series
      ? [
          { name: t('Read'), values: series.read },
          { name: t('Write'), values: series.write },
        ]
      : series
  const [selected, change] = useValue(props, 0)
  const [hidden, hide] = useState<string[]>([])
  const n = data[0]?.values.length ?? 0
  const active = Math.max(0, Math.min(n - 1, Math.floor(selected)))
  const visible = data.filter((row) => !hidden.includes(row.name))
  const rows = visible.length ? visible : data
  const invalid =
    new Set(data.map((s) => s.name)).size !== data.length ||
    (labels && labels.length !== n) ||
    data.some((s) => s.values.length !== n || s.values.some((v) => !Number.isFinite(v))) ||
    (minimum !== undefined && !Number.isFinite(minimum)) ||
    (maximum !== undefined && !Number.isFinite(maximum)) ||
    (minimum !== undefined && maximum !== undefined && minimum >= maximum) ||
    !Number.isFinite(active)
  if (invalid) return { error: t('Invalid chart data') } as const
  if (!n) return { empty: t('No data') } as const
  const model = geometry(
    rows.map((row) => ({ ...row, color: row.color ?? ink(data.indexOf(row)) })),
    minimum,
    maximum,
  )
  const { low, high } = model
  if (
    low > high ||
    rows.some((s) => s.values.some((v) => v < low || v > high)) ||
    !Number.isFinite(high - low) ||
    (validate && !validate(rows))
  )
    return { error: t('Invalid chart data') } as const

  function canToggle(row: Series) {
    return (
      !rows.includes(row) || (rows.length > 1 && (!validate || validate(rows.filter((item) => item !== row))))
    )
  }
  function toggle(row: Series) {
    hide(rows.includes(row) ? [...hidden, row.name] : hidden.filter((name) => name !== row.name))
  }
  const number = new Intl.NumberFormat(locale, { maximumFractionDigits: 6 })
  const format = (value: number) => [number.format(value), props.unit].filter(Boolean).join(' ')
  function pick(e: React.MouseEvent<SVGSVGElement>) {
    const box = e.currentTarget.getBoundingClientRect()
    if (!box.width) return
    change(
      Math.max(
        0,
        Math.min(n - 1, Math.floor((((e.clientX - box.left) * 360) / box.width - 20) / model.width)),
      ),
    )
  }
  return { format, pick, model, active, change, data, rows, n, canToggle, toggle } as const
}
