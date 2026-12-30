import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Comparing challenges. Override the default label and options through props. */
export type TraceSpanProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'TraceSpan',
  group: 'monitoring',
  title: 'Comparing challenges',
  preset: ['diff', 'Duration', ['81 ms', '123 ms']],
} as const

export function TraceSpanView(props: TraceSpanProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
