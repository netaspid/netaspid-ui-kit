import { Chart } from './Chart'
import { ink, point } from './geometry'
import { treemap } from './layout'
import type { ChartProps, SankeyProps } from './types'

export function Treemap(props: ChartProps) {
  return (
    <Chart props={props} axes={false}>
      {(model) =>
        treemap(model).map(({ name, cells }, j) => (
          <g key={name}>
            {cells.map((cell, i) => (
              <rect key={i} {...cell} fill={ink(i + j)} stroke="var(--ui-color-surface)" />
            ))}
          </g>
        ))
      }
    </Chart>
  )
}

export function Sankey(props: SankeyProps) {
  return (
    <Chart props={props} axes={false}>
      {({ rows, n, high, low }) =>
        rows.map(({ name, color, values }, j) => (
          <g key={name} fill="none" stroke={color} opacity=".7">
            {values.map((v, i) => {
              const a = props.circular ? point(j, n, 76) : [20, 10 + ((j + 0.5) * 160) / rows.length]
              const b = props.circular ? point(i, n, 76) : [340, 10 + ((i + 0.5) * 160) / n]
              return (
                <path
                  key={i}
                  d={'M' + a + ' Q180 90 ' + b}
                  strokeWidth={(Math.abs(v) * 18) / (high - low || 1)}
                />
              )
            })}
          </g>
        ))
      }
    </Chart>
  )
}

export function Chord(props: ChartProps) {
  return <Sankey {...props} circular />
}
