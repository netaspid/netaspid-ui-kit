import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderGraph } from '../renderers'

/** Step-by-step schedule. Override the default label through props. */
export type StepChartProps = ControlProps & LabelProps

const definition = {
  name: 'StepChart',
  group: 'charts',
  title: 'Step-by-step schedule',
  preset: ['stair', 'Residue', []],
} as const

export function StepChartView(props: StepChartProps) {
  return <PatternHost definition={definition} inputs={props} render={renderGraph} />
}
