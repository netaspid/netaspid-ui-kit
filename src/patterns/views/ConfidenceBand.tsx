import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderGraph } from '../renderers'

/** Trust area. Override the default label through props. */
export type ConfidenceBandProps = ControlProps & LabelProps

const definition = {
  name: 'ConfidenceBand',
  group: 'charts',
  title: 'Trust area',
  preset: ['band', 'Assessment', []],
} as const

export function ConfidenceBandView(props: ConfidenceBandProps) {
  return <PatternHost definition={definition} inputs={props} render={renderGraph} />
}
