import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderGraph } from '../renderers'

/** Borders of control. Override the default label through props. */
export type ControlChartProps = ControlProps & LabelProps

const definition = {
  name: 'ControlChart',
  group: 'charts',
  title: 'Borders of control',
  preset: ['control', 'Precision', []],
} as const

export function ControlChartView(props: ControlChartProps) {
  return <PatternHost definition={definition} inputs={props} render={renderGraph} />
}
