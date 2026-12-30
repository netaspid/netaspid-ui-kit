import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Switch user. Override the default label and options through props. */
export type UserSwitcherProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'UserSwitcher',
  group: 'os',
  title: 'Switch user',
  preset: ['person', 'Account', ['Mira Lee', 'Jan Serov', 'Guest']],
} as const

export function UserSwitcherView(props: UserSwitcherProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
