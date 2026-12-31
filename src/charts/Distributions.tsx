import { Chart } from './Chart'
import { ink } from './geometry'
import { density, histogram, nonnegative, pareto } from './statistics'
import type { ChartProps, HistogramProps } from './types'

export function DensityCurve(props: ChartProps) {
  return (
    <Chart props={props} axes={false}>
      {({ rows, low, high }) =>
        rows.map((row) => (
          <polyline
            key={row.name}
            fill="none"
            stroke={row.color}
            strokeWidth={2}
            points={density(row.values, low, high)
              .map((v, i) => [20 + i * 5, 160 - v * 140])
              .join(' ')}
          />
        ))
      }
    </Chart>
  )
}

export function Ridgeline(props: ChartProps) {
  return (
    <Chart props={props} axes={false}>
      {({ rows, low, high }) =>
        rows.map((row, j) => {
          const dy = 150 / rows.length
          const base = 15 + (j + 1) * dy
          return (
            <polygon
              key={row.name}
              stroke={row.color}
              fill={row.color}
              fillOpacity=".35"
              points={[
                [20, base],
                ...density(row.values, low, high).map((v, i) => [20 + i * 5, base - v * dy]),
                [335, base],
              ].join(' ')}
            />
          )
        })
      }
    </Chart>
  )
}

export function ViolinPlot(props: ChartProps) {
  return (
    <Chart props={props}>
      {({ rows, low, high }) =>
        rows.map((row, j) => {
          const dx = 320 / rows.length
          const mid = 20 + (j + 0.5) * dx
          const bins = density(row.values, low, high)
          return (
            <polygon
              key={row.name}
              stroke={row.color}
              fill={row.color}
              fillOpacity=".35"
              points={[
                ...bins.map((v, i) => [mid + dx * 0.45 * v, 160 - (i * 140) / 63]),
                ...bins.map((v, i) => [mid - dx * 0.45 * v, 160 - (i * 140) / 63]).reverse(),
              ].join(' ')}
            />
          )
        })
      }
    </Chart>
  )
}

export function Histogram(props: HistogramProps) {
  return (
    <Chart props={props} axes={false}>
      {(model) => {
        const { rows } = model
        const { count, histograms, maximum } = histogram(model, props.bins)
        return histograms.map((bins, j) =>
          bins.map((v, i) => {
            const w = 320 / count
            return (
              <rect
                key={i}
                x={20 + w * (i + j / rows.length)}
                width={(w * 0.94) / rows.length}
                height={(140 * v) / maximum}
                y={160 - (140 * v) / maximum}
                fill={rows[j].color}
              />
            )
          }),
        )
      }}
    </Chart>
  )
}

export function DistributionStrip(props: ChartProps) {
  return (
    <Chart props={props} axes={false}>
      {({ rows, y }) =>
        rows.map(({ name, values, color }, j) => (
          <g key={name}>
            {values.map((v, i) => (
              <circle
                key={i}
                cx={340 - 2 * y(v)}
                cy={15 + ((j + 0.5) * 150) / rows.length}
                r={4}
                fill={color}
                opacity=".7"
              />
            ))}
          </g>
        ))
      }
    </Chart>
  )
}

export function ParetoChart(props: ChartProps) {
  return (
    <Chart props={props} validate={nonnegative}>
      {(model) => {
        const { x, y, width } = model
        const { values, points } = pareto(model)
        return (
          <>
            {values.map((v, i) => (
              <rect
                key={i}
                x={x(i) - width * 0.4}
                width={width * 0.8}
                height={y(0) - y(v)}
                y={y(v)}
                fill={ink(0)}
              />
            ))}
            <polyline points={points} stroke={ink(1)} fill="none" strokeWidth="2" />
          </>
        )
      }}
    </Chart>
  )
}
