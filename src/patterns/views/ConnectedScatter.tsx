import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderGraph } from '../renderers'

/** Trajectory of observations. Override the default label through props. */
export type ConnectedScatterProps = ControlProps & LabelProps

const definition = {
  name: 'ConnectedScatter',
  group: 'charts',
  title: 'Trajectory of observations',
  preset: ['trace', 'Cycle', []],
} as const

export function ConnectedScatterView(props: ConnectedScatterProps) {
  return <PatternHost definition={definition} inputs={props} render={renderGraph} />
}
