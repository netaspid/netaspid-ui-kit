import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Days of the week. Override the default label and options through props. */
export type WeekdayPickerProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'WeekdayPicker',
  group: 'forms',
  title: 'Days of the week',
  preset: ['multi', 'Schedule', ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']],
} as const

export function WeekdayPickerView(props: WeekdayPickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
