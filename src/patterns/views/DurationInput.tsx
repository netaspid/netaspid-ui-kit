import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Duration. Override the default label and options through props. */
export type DurationInputProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'DurationInput',
  group: 'forms',
  title: 'Duration',
  preset: ['unit', 'Time of session', ['45', 'min']],
} as const

export function DurationInputView(props: DurationInputProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
