import { Button } from '../base/actions/Button'
import { useLocale } from '../locale/useLocale'
import { ink } from './geometry'
import type { ChartFrameProps } from './types'
import { useChart } from './useChart'

export function Chart({ props, children, axes = true, validate }: ChartFrameProps) {
  const { translate: t, locale } = useLocale()
  const { label, labels } = props
  const chart = useChart(props, validate)
  if ('error' in chart) return <span role="alert">{chart.error}</span>
  if ('empty' in chart) return <span role="status">{chart.empty}</span>
  const { model, active, change, data, rows, n, canToggle, toggle, format, pick } = chart
  const { x, low, high, baseline } = model
  return (
    <figure className="ns-panel" lang={locale}>
      <figcaption>{label}</figcaption>
      <div className="ns-row">
        {data.map((s, i) => (
          <Button
            key={s.name}
            variant="secondary"
            disabled={!canToggle(s)}
            aria-pressed={rows.includes(s)}
            onClick={() => toggle(s)}
          >
            <span style={{ color: s.color ?? ink(i) }} aria-hidden>
              ■
            </span>
            {s.name}
          </Button>
        ))}
      </div>
      <svg
        role="img"
        aria-label={label}
        viewBox="0 0 360 180"
        width="100%"
        preserveAspectRatio="xMidYMid meet"
        onClick={pick}
      >
        {axes && (
          <g stroke="currentColor" opacity={0.25}>
            <line x1="20" x2="340" y1={baseline} y2={baseline} />
            <line x1={x(active)} x2={x(active)} y1="12" y2="168" strokeDasharray="3 3" />
          </g>
        )}
        {children({ ...model, active })}
      </svg>
      {axes && (
        <small>
          {format(low)} – {format(high)}
        </small>
      )}
      <div className="ns-row">
        <Button variant="secondary" disabled={!active} onClick={() => change(active - 1)}>
          {t('Previous')}
        </Button>
        <output>
          {labels?.[active] ?? active + 1} ·{' '}
          {rows.map((s) => s.name + ' ' + format(s.values[active])).join(' / ')}
        </output>
        <Button variant="secondary" disabled={active >= n - 1} onClick={() => change(active + 1)}>
          {t('Next')}
        </Button>
      </div>
      <details>
        <summary>{t('Data')}</summary>
        <div className="ns-scroll">
          <table>
            <thead>
              <tr>
                <th>{label}</th>
                {rows.map((s) => (
                  <th key={s.name}>{s.name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows[0].values.map((_, i) => (
                <tr key={i}>
                  <th>{labels?.[i] ?? i + 1}</th>
                  {rows.map((s) => (
                    <td key={s.name}>{format(s.values[i])}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </figure>
  )
}
