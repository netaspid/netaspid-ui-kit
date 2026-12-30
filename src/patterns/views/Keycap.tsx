import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Keyboard. Override the default label and options through props. */
export type KeycapProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'Keycap',
  group: 'basic',
  title: 'Keyboard',
  preset: ['key', 'Command palette', ['Ctrl', 'K']],
} as const

export function KeycapView(props: KeycapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
