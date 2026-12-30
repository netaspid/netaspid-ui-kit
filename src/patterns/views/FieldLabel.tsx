import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Signature with explanation. Override the default label and options through props. */
export type FieldLabelProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'FieldLabel',
  group: 'forms',
  title: 'Signature with explanation',
  preset: ['note', 'Object code', ['Just the numbers']],
} as const

export function FieldLabelView(props: FieldLabelProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
