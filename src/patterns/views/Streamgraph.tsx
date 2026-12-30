import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderGraph } from '../renderers'

/** Time streams. Override the default label through props. */
export type StreamgraphProps = ControlProps & LabelProps

const definition = {
  name: 'Streamgraph',
  group: 'charts',
  title: 'Time streams',
  preset: ['stream', 'Audience', []],
} as const

export function StreamgraphView(props: StreamgraphProps) {
  return <PatternHost definition={definition} inputs={props} render={renderGraph} />
}
