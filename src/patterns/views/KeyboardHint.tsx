import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Tip of combination. Override the default label and options through props. */
export type KeyboardHintProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'KeyboardHint',
  group: 'basic',
  title: 'Tip of combination',
  preset: ['key', 'Retry the change', ['Ctrl', 'Shift', 'Z']],
} as const

export function KeyboardHintView(props: KeyboardHintProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
