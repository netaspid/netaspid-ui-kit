import { Chart } from './Chart'
import { ink } from './geometry'
import type { AnnotationsProps, ChartProps, Plot, ThresholdsProps } from './types'

export function traces({ rows, x, y, n, active, low }: Plot, area = false, step = false) {
  return rows.map(({ name, color, values }) => {
    const d = values
      .map((v, i) =>
        !i ? 'M' + x(i) + ' ' + y(v) : step ? 'H' + x(i) + 'V' + y(v) : 'L' + x(i) + ' ' + y(v),
      )
      .join(' ')
    return (
      <g key={name}>
        {area && <path d={d + 'V' + y(low) + 'H' + x(0) + 'Z'} fill={color} opacity=".22" />}
        <path d={d} stroke={color} strokeWidth="2" fill="none" />
        {n <= 80 &&
          values.map((v, i) => <circle key={i} cx={x(i)} cy={y(v)} r={active === i ? 4 : 2} fill={color} />)}
      </g>
    )
  })
}

export function TimeSeries(props: ChartProps) {
  return <Chart props={props}>{(model) => traces(model)}</Chart>
}

export function Area(props: ChartProps) {
  return <Chart props={props}>{(model) => traces(model, true)}</Chart>
}

export function StepChart(props: ChartProps) {
  return <Chart props={props}>{(model) => traces(model, false, true)}</Chart>
}

export function Thresholds(props: ThresholdsProps) {
  return (
    <Chart props={props}>
      {(model) => (
        <>
          {traces(model)}
          {props.thresholds?.filter(Number.isFinite).map((v, i) => (
            <line
              key={i}
              x1={20}
              x2={340}
              y1={model.y(v)}
              y2={model.y(v)}
              stroke={ink(1)}
              strokeDasharray="6 3"
            />
          ))}
        </>
      )}
    </Chart>
  )
}

export function Annotations(props: AnnotationsProps) {
  return (
    <Chart props={props}>
      {(model) => (
        <>
          {traces(model)}
          {props.notes
            ?.filter((note) => note.index >= 0 && note.index < model.n)
            .map((note, i) => (
              <text
                key={i}
                x={model.x(note.index)}
                y={model.y(model.rows[0].values[note.index]) - 6}
                textAnchor="middle"
                fill="currentColor"
                fontSize="10"
              >
                {note.text}
              </text>
            ))}
        </>
      )}
    </Chart>
  )
}

export function Stat(props: ChartProps) {
  return (
    <Chart props={props} axes={false}>
      {({ rows, active }) => (
        <text x="180" y="100" textAnchor="middle" fill="currentColor" fontSize="32">
          {rows[0].values[active]} {props.unit}
        </text>
      )}
    </Chart>
  )
}
