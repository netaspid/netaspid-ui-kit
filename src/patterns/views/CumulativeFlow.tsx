import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderGraph } from '../renderers'

/** Accumulated flow. Override the default label through props. */
export type CumulativeFlowProps = ControlProps & LabelProps

const definition = {
  name: 'CumulativeFlow',
  group: 'charts',
  title: 'Accumulated flow',
  preset: ['cumulative', 'Queue', []],
} as const

export function CumulativeFlowView(props: CumulativeFlowProps) {
  return <PatternHost definition={definition} inputs={props} render={renderGraph} />
}
