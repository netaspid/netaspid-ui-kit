import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Schedule of duty. Override the default label and options through props. */
export type ShiftRosterProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ShiftRoster',
  group: 'patterns',
  title: 'Schedule of duty',
  preset: ['rack', 'Today', ['user', 'user', 'users']],
} as const

export function ShiftRosterView(props: ShiftRosterProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
