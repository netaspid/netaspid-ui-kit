import { Chart } from './Chart'
import { ink } from './geometry'
import { stream } from './layout'
import { fourSeries, rankPoints, twoSeries } from './statistics'
import type { ChartProps, Plot } from './types'

export function OHLC(props: ChartProps) {
  return (
    <Chart props={props} validate={fourSeries}>
      {({ rows, x, y, width }) =>
        rows[0].values.map((open, i) => {
          const close = rows[3].values[i]
          return (
            <g key={i} stroke={ink(close < open ? 1 : 0)} strokeWidth={2}>
              <line x1={x(i)} x2={x(i)} y1={y(rows[1].values[i])} y2={y(rows[2].values[i])} />
              <line x1={x(i) - width * 0.25} x2={x(i)} y1={y(open)} y2={y(open)} />
              <line x1={x(i)} x2={x(i) + width * 0.25} y1={y(close)} y2={y(close)} />
            </g>
          )
        })
      }
    </Chart>
  )
}

function streamBands(model: Plot, center: boolean) {
  return stream(model, center).map(({ name, color, points }) => (
    <polygon key={name} fill={color} opacity=".75" points={points} />
  ))
}

export function Streamgraph(props: ChartProps) {
  return (
    <Chart props={props} axes={false}>
      {(model) => streamBands(model, true)}
    </Chart>
  )
}

export function CumulativeFlow(props: ChartProps) {
  return (
    <Chart props={props} axes={false}>
      {(model) => streamBands(model, false)}
    </Chart>
  )
}

export function ConnectedScatter(props: ChartProps) {
  return (
    <Chart props={props} axes={false} validate={twoSeries}>
      {({ rows, y, active }) => {
        const points = rows[0].values.map((v, i) => [340 - 2 * y(v), y(rows[1].values[i])])
        return (
          <>
            <polyline points={points.join(' ')} fill="none" stroke={ink(0)} strokeWidth={2} />
            {points.map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r={active === i ? 6 : 3} fill={ink(1)} />
            ))}
          </>
        )
      }}
    </Chart>
  )
}

export function ParallelCoordinates(props: ChartProps) {
  return (
    <Chart props={props}>
      {({ rows, x, y }) => (
        <>
          {rows[0].values.map((_, i) => (
            <line key={i} x1={x(i)} x2={x(i)} y1={20} y2={160} stroke="var(--ui-color-border)" />
          ))}
          {rows.map(({ name, color, values }) => (
            <polyline
              key={name}
              stroke={color}
              strokeWidth="2"
              fill="none"
              points={values.map((v, i) => [x(i), y(v)]).join(' ')}
            />
          ))}
        </>
      )}
    </Chart>
  )
}

export function BumpChart(props: ChartProps) {
  return (
    <Chart props={props} axes={false}>
      {(model) =>
        model.rows.map(({ values, name, color }) => {
          const points = rankPoints(model, values)
          return (
            <g key={name}>
              <polyline stroke={color} strokeWidth="2" fill="none" points={points.join(' ')} />
              {points.map(([cx, cy], i) => (
                <circle key={i} cx={cx} cy={cy} r="4" fill={color} />
              ))}
            </g>
          )
        })
      }
    </Chart>
  )
}

export function BulletChart(props: ChartProps) {
  return (
    <Chart props={props} axes={false} validate={twoSeries}>
      {({ rows, y, n }) =>
        rows[0].values.map((v, i) => {
          const mid = 15 + (150 * (i + 0.5)) / n
          const target = 340 - 2 * y(rows[1].values[i])
          return (
            <g key={i}>
              <rect
                x={340 - 2 * Math.max(y(0), y(v))}
                y={mid - 36 / n}
                width={2 * Math.abs(y(0) - y(v))}
                height={72 / n}
                fill={ink(0)}
              />
              <line
                x1={target}
                x2={target}
                y1={mid - 62 / n}
                y2={mid + 62 / n}
                stroke="currentColor"
                strokeWidth={3}
              />
            </g>
          )
        })
      }
    </Chart>
  )
}

export function PopulationMirror(props: ChartProps) {
  return (
    <Chart props={props} axes={false} validate={twoSeries}>
      {({ rows, n, low, high }) =>
        rows.map(({ values, color }, j) =>
          values.map((v, i) => {
            const w = (150 * Math.abs(v)) / (Math.max(high, -low) || 1)
            return (
              <rect
                key={i}
                x={j ? 180 : 180 - w}
                y={10 + (160 * i) / n}
                width={w}
                height={150 / n}
                fill={color}
              />
            )
          }),
        )
      }
    </Chart>
  )
}

export function WinLoss(props: ChartProps) {
  return (
    <Chart props={props} axes={false}>
      {({ rows, x, width }) =>
        rows[0].values.map((v, i) => (
          <rect
            key={i}
            x={x(i) - width * 0.45}
            y={v > 0 ? 20 : 90}
            width={width * 0.9}
            height={v === 0 ? 1 : 70}
            fill={ink(v < 0 ? 1 : 0)}
          />
        ))
      }
    </Chart>
  )
}
