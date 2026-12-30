import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Comparison operator. Override the default label and options through props. */
export type OperatorSelectProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'OperatorSelect',
  group: 'forms',
  title: 'Comparison operator',
  preset: ['select', 'Filter conditions', ['At least', 'At most', 'Equal to']],
} as const

export function OperatorSelectView(props: OperatorSelectProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
