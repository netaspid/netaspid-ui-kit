import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Menu button. Override the default label and options through props. */
export type DropdownButtonProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'DropdownButton',
  group: 'basic',
  title: 'Menu button',
  preset: ['menu', 'Send', ['Letter', 'By reference', 'Team']],
} as const

export function DropdownButtonView(props: DropdownButtonProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
