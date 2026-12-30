import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderGraph } from '../renderers'

/** Half-ring. Override the default label through props. */
export type SemiDonutProps = ControlProps & LabelProps

const definition = {
  name: 'SemiDonut',
  group: 'charts',
  title: 'Half-ring',
  preset: ['semi', 'Implementation of the plan', []],
} as const

export function SemiDonutView(props: SemiDonutProps) {
  return <PatternHost definition={definition} inputs={props} render={renderGraph} />
}
