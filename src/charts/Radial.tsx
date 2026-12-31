import { Chart } from './Chart'
import { ink, point } from './geometry'
import { segments } from './layout'
import { nonnegative } from './statistics'
import type { ChartProps, DonutProps } from './types'

export function Radar(props: ChartProps) {
  return (
    <Chart props={props} axes={false}>
      {({ rows, n, high, low }) => (
        <>
          {[20, 40, 60, 80].map((r) => (
            <polygon
              key={r}
              fill="none"
              stroke="var(--ui-color-border)"
              points={rows[0].values.map((_, i) => point(i, n, r)).join(' ')}
            />
          ))}
          {rows.map(({ values, name, color }) => (
            <polygon
              key={name}
              points={values.map((v, i) => point(i, n, (80 * (v - low)) / (high - low || 1))).join(' ')}
              fill={color}
              fillOpacity=".15"
              stroke={color}
              strokeWidth="2"
            />
          ))}
        </>
      )}
    </Chart>
  )
}

export function Donut(props: DonutProps) {
  const hole = Math.max(0, Math.min(76, props.hole ?? 44))
  return (
    <Chart props={props} axes={false} validate={nonnegative}>
      {({ rows, active }) =>
        rows.map(({ values, name }, j) => {
          const width = (80 - hole) / rows.length
          return (
            <g
              key={name}
              transform={props.half ? 'translate(180 130) rotate(180)' : 'translate(180 90) rotate(-90)'}
            >
              {segments(values, props.half ? 50 : 100).map(({ start, length }, i) => {
                return (
                  <circle
                    key={i}
                    pathLength={100}
                    r={hole + width * (j + 0.5)}
                    fill="none"
                    stroke={ink(i)}
                    strokeWidth={width}
                    strokeDasharray={length + ' ' + (100 - length)}
                    strokeDashoffset={-start}
                    opacity={active === i ? 1 : 0.75}
                  />
                )
              })}
            </g>
          )
        })
      }
    </Chart>
  )
}

export function Pie(props: ChartProps) {
  return <Donut {...props} hole={0} />
}

export function SemiDonut(props: ChartProps) {
  return <Donut {...props} half />
}

export function PolarArea(props: ChartProps) {
  return (
    <Chart props={props} axes={false}>
      {({ rows, n, high, low }) =>
        rows[0].values.map((v, i) => {
          const r = 80 * Math.sqrt((v - low) / (high - low || 1))
          return (
            <path
              key={i}
              d={'M180 90 L' + point(i, n, r) + ' A' + r + ' ' + r + ' 0 0 1 ' + point(i + 1, n, r) + 'Z'}
              fill={ink(i)}
            />
          )
        })
      }
    </Chart>
  )
}

export function Gauge(props: ChartProps) {
  return (
    <Chart props={props} axes={false}>
      {({ rows, active, low, high }) =>
        rows.map(({ name, color, values }, i) => {
          const fraction = Math.min(1, Math.max(0, (values[active] - low) / (high - low || 1)))
          const width = 72 / rows.length
          return (
            <g key={name} transform="translate(180 90) rotate(-90)" fill="none" strokeWidth={width * 0.8}>
              <circle r={80 - width * (i + 0.5)} stroke="var(--ui-color-border)" />
              <circle
                r={80 - width * (i + 0.5)}
                pathLength={100}
                stroke={color}
                strokeDasharray={fraction * 100 + ' 100'}
              />
            </g>
          )
        })
      }
    </Chart>
  )
}
