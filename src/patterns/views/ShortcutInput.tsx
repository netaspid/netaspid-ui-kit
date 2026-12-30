import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Entering a combination. Override the default label and options through props. */
export type ShortcutInputProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ShortcutInput',
  group: 'forms',
  title: 'Entering a combination',
  preset: ['key', 'Quick access', ['Alt', 'K']],
} as const

export function ShortcutInputView(props: ShortcutInputProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
