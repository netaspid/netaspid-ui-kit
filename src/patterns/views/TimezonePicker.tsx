import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Time zone. Override the default label and options through props. */
export type TimezonePickerProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'TimezonePicker',
  group: 'forms',
  title: 'Time zone',
  preset: ['select', 'Meeting time', ['Moscow UTC+3', 'Samara UTC+4', 'Omsk UTC+6', 'Irkutsk UTC+8']],
} as const

export function TimezonePickerView(props: TimezonePickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
