import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderGraph } from '../renderers'

/** Parallel tracks. Override the default label through props. */
export type SwimlaneChartProps = ControlProps & LabelProps

const definition = {
  name: 'SwimlaneChart',
  group: 'charts',
  title: 'Parallel tracks',
  preset: ['swim', 'Challenges', []],
} as const

export function SwimlaneChartView(props: SwimlaneChartProps) {
  return <PatternHost definition={definition} inputs={props} render={renderGraph} />
}
