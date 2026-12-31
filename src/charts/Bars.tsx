import { funnel, stacked, waterfall } from './barLayout'
import { Chart } from './Chart'
import { ink } from './geometry'
import type { ChartProps } from './types'

export function GroupedBar(props: ChartProps) {
  return (
    <Chart props={props}>
      {({ rows, x, y, width }) =>
        rows.map(({ values, name, color }, j) => (
          <g key={name} fill={color}>
            {values.map((v, i) => (
              <rect
                key={i}
                x={x(i) - width * 0.4 + (width * 0.8 * j) / rows.length}
                width={(width * 0.8) / rows.length}
                y={Math.min(y(v), y(0))}
                height={Math.abs(y(v) - y(0))}
              />
            ))}
          </g>
        ))
      }
    </Chart>
  )
}

export function StackedBar(props: ChartProps) {
  return (
    <Chart props={props} axes={false}>
      {(model) =>
        stacked(model).map((bars, i) => (
          <g key={i}>
            {bars.map((bar, j) => (
              <rect key={j} {...bar} />
            ))}
          </g>
        ))
      }
    </Chart>
  )
}

export function Lollipop(props: ChartProps) {
  return (
    <Chart props={props}>
      {({ rows, x, y }) =>
        rows.map(({ name, color, values }) => (
          <g key={name} stroke={color} fill={color}>
            {values.map((v, i) => (
              <g key={i}>
                <line x1={x(i)} x2={x(i)} y1={y(0)} y2={y(v)} />
                <circle cx={x(i)} cy={y(v)} r={4} />
              </g>
            ))}
          </g>
        ))
      }
    </Chart>
  )
}

export function Waterfall(props: ChartProps) {
  return (
    <Chart props={props} axes={false}>
      {(model) => waterfall(model).map((bar, i) => <rect key={i} {...bar} />)}
    </Chart>
  )
}

export function FunnelChart(props: ChartProps) {
  return (
    <Chart props={props} axes={false}>
      {(model) => funnel(model).map((points, i) => <polygon key={i} fill={ink(i)} points={points} />)}
    </Chart>
  )
}
