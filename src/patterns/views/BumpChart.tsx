import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderGraph } from '../renderers'

/** Change in rating. Override the default label through props. */
export type BumpChartProps = ControlProps & LabelProps

const definition = {
  name: 'BumpChart',
  group: 'charts',
  title: 'Change in rating',
  preset: ['bump', 'Leaders', []],
} as const

export function BumpChartView(props: BumpChartProps) {
  return <PatternHost definition={definition} inputs={props} render={renderGraph} />
}
