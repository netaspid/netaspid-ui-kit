import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Fixed button. Override the default label and options through props. */
export type ToggleButtonProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ToggleButton',
  group: 'basic',
  title: 'Fixed button',
  preset: ['toggle', 'Secure', ['pin']],
} as const

export function ToggleButtonView(props: ToggleButtonProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
