import { Chart } from './Chart'
import { traces } from './Series'
import { ink } from './geometry'
import { fourSeries, paired, quantileScale } from './statistics'
import type { ChartProps, ScatterProps } from './types'

export function Scatter(props: ScatterProps) {
  return (
    <Chart props={props}>
      {({ rows, x, y }) =>
        rows.map(({ name, color, values }) => (
          <g key={name} fill={color} opacity=".8">
            {values.map((v, i) => (
              <circle key={i} cx={x(i)} cy={y(v)} r={Math.sqrt(Math.abs(props.radii?.[i] ?? 16))} />
            ))}
          </g>
        ))
      }
    </Chart>
  )
}

export function Candlestick(props: ChartProps) {
  return (
    <Chart props={props} validate={fourSeries}>
      {({ rows, x, y, width }) =>
        rows[0].values.map((open, i) => {
          const high = rows[1].values[i],
            low = rows[2].values[i],
            close = rows[3].values[i]
          const color = ink(close >= open ? 0 : 1)
          return (
            <g key={i} stroke={color} fill={color}>
              <line x1={x(i)} x2={x(i)} y1={y(low)} y2={y(high)} />
              <rect
                x={x(i) - width * 0.3}
                width={width * 0.6}
                y={y(Math.max(open, close))}
                height={Math.max(1, Math.abs(y(close) - y(open)))}
              />
            </g>
          )
        })
      }
    </Chart>
  )
}

export function BoxPlot(props: ChartProps) {
  return (
    <Chart props={props}>
      {({ rows, y }) =>
        rows.map(({ values, color, name }, i) => {
          const q = quantileScale(values, y)
          const x = 20 + ((i + 0.5) * 320) / rows.length
          return (
            <g key={name} stroke={color} strokeWidth="2">
              <line x1={x} x2={x} y1={q(0)} y2={q(1)} />
              <rect
                x={x - 12}
                y={q(0.75)}
                width={24}
                height={q(0.25) - q(0.75)}
                fill="var(--ui-color-surface)"
              />
              <line x1={x - 12} x2={x + 12} y1={q(0.5)} y2={q(0.5)} />
            </g>
          )
        })
      }
    </Chart>
  )
}

export function ConfidenceBand(props: ChartProps) {
  return (
    <Chart props={props} validate={paired}>
      {(m) => {
        const [a, b] = m.rows.map((s) => s.values.map((v, i) => [m.x(i), m.y(v)].join(',')))
        return (
          <>
            <polygon points={[...a, ...b.reverse()].join(' ')} fill={ink(0)} opacity=".22" />
            {traces(m)}
          </>
        )
      }}
    </Chart>
  )
}

export function ErrorBars(props: ChartProps) {
  return (
    <Chart props={props} validate={paired}>
      {({ rows, x, y }) =>
        rows[0].values.map((a, i) => {
          const b = rows[1].values[i]
          return (
            <g key={i} stroke={ink(0)} strokeWidth="2">
              <line x1={x(i)} x2={x(i)} y1={y(a)} y2={y(b)} />
              {[a, b].map((v, j) => (
                <circle key={j} cx={x(i)} cy={y(v)} r={3} fill={ink(j)} />
              ))}
            </g>
          )
        })
      }
    </Chart>
  )
}

export function RangeBars(props: ChartProps) {
  return (
    <Chart props={props} axes={false} validate={paired}>
      {({ rows, y, n }) =>
        rows[0].values.map((a, i) => {
          const b = rows[1].values[i]
          return (
            <rect
              key={i}
              x={20 + 2 * (160 - y(Math.min(a, b)))}
              y={15 + (i * 150) / n}
              width={2 * Math.abs(y(a) - y(b))}
              height={120 / n}
              fill={ink(i)}
            />
          )
        })
      }
    </Chart>
  )
}
