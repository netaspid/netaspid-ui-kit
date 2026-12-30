import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Static prefix. Override the default label and options through props. */
export type PrefixInputProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'PrefixInput',
  group: 'forms',
  title: 'Static prefix',
  preset: ['prefix', 'Working area', ['ui.', 'studio']],
} as const

export function PrefixInputView(props: PrefixInputProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
