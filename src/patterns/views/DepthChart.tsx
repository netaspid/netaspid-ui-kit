import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderGraph } from '../renderers'

/** A glass of applications. Override the default label through props. */
export type DepthChartProps = ControlProps & LabelProps

const definition = {
  name: 'DepthChart',
  group: 'charts',
  title: 'A glass of applications',
  preset: ['depth', 'Supply and demand', []],
} as const

export function DepthChartView(props: DepthChartProps) {
  return <PatternHost definition={definition} inputs={props} render={renderGraph} />
}
