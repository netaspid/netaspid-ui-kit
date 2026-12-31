import { Chart } from './Chart'
import { ink } from './geometry'
import { hexagons, waffle } from './layout'
import type { ChartProps } from './types'

export function Heatmap(props: ChartProps) {
  return (
    <Chart props={props} axes={false}>
      {({ rows, n, high, low }) =>
        rows.map(({ name, color, values }, j) => (
          <g key={name} fill={color}>
            {values.map((v, i) => (
              <rect
                key={i}
                x={20 + (i * 320) / n}
                y={10 + (160 * j) / rows.length}
                width={310 / n}
                height={150 / rows.length}
                opacity={0.1 + (0.9 * (v - low)) / (high - low || 1)}
              />
            ))}
          </g>
        ))
      }
    </Chart>
  )
}

export function DotMatrix(props: ChartProps) {
  return (
    <Chart props={props} axes={false}>
      {({ rows, x, width, high, low }) =>
        rows.map(({ name, color, values }, j) => (
          <g key={name} fill={color}>
            {values.map((v, i) => (
              <circle
                key={i}
                cx={x(i)}
                cy={10 + (160 * (j + 0.5)) / rows.length}
                r={Math.min(width, 160 / rows.length) * 0.45 * Math.sqrt((v - low) / (high - low || 1))}
              />
            ))}
          </g>
        ))
      }
    </Chart>
  )
}

export function Waffle(props: ChartProps) {
  return (
    <Chart props={props} axes={false}>
      {(model) =>
        waffle(model).map((index, i) => (
          <rect
            key={i}
            x={100 + (i % 10) * 16}
            y={10 + Math.floor(i / 10) * 16}
            width={14}
            height={14}
            fill={index < 0 ? 'var(--ui-color-border)' : ink(index)}
          />
        ))
      }
    </Chart>
  )
}

export function Hexbin(props: ChartProps) {
  return (
    <Chart props={props}>
      {(model) =>
        hexagons(model).map(({ key, count, selected, ...cell }) => (
          <polygon
            key={key}
            {...cell}
            stroke={selected ? 'currentColor' : 'var(--ui-color-surface)'}
            strokeWidth={selected ? 2 : 1}
          >
            <title>{count}</title>
          </polygon>
        ))
      }
    </Chart>
  )
}
