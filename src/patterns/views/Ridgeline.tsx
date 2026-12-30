import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderGraph } from '../renderers'

/** Row distributions. Override the default label through props. */
export type RidgelineProps = ControlProps & LabelProps

const definition = {
  name: 'Ridgeline',
  group: 'charts',
  title: 'Row distributions',
  preset: ['ridges', 'Response', []],
} as const

export function RidgelineView(props: RidgelineProps) {
  return <PatternHost definition={definition} inputs={props} render={renderGraph} />
}
