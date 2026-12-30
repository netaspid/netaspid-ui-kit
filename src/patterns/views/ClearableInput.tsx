import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Cleared field. Override the default label and options through props. */
export type ClearableInputProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ClearableInput',
  group: 'forms',
  title: 'Cleared field',
  preset: ['clear', 'Search', ['Summer']],
} as const

export function ClearableInputView(props: ClearableInputProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
