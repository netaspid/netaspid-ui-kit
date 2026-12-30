import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderGraph } from '../renderers'

/** Changing positions. Override the default label through props. */
export type SlopeChartProps = ControlProps & LabelProps

const definition = {
  name: 'SlopeChart',
  group: 'charts',
  title: 'Changing positions',
  preset: ['slope', 'Quarters', []],
} as const

export function SlopeChartView(props: SlopeChartProps) {
  return <PatternHost definition={definition} inputs={props} render={renderGraph} />
}
