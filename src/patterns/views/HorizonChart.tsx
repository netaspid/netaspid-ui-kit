import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderGraph } from '../renderers'

/** Layer graph. Override the default label through props. */
export type HorizonChartProps = ControlProps & LabelProps

const definition = {
  name: 'HorizonChart',
  group: 'charts',
  title: 'Layer graph',
  preset: ['horizon', 'Traffic', []],
} as const

export function HorizonChartView(props: HorizonChartProps) {
  return <PatternHost definition={definition} inputs={props} render={renderGraph} />
}
