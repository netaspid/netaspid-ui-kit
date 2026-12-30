import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Choice of the month. Override the default label and options through props. */
export type MonthPickerProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'MonthPicker',
  group: 'forms',
  title: 'Choice of the month',
  preset: ['picker', 'Start of the season', ['January', 'February', 'March', 'April', 'May', 'June']],
} as const

export function MonthPickerView(props: MonthPickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
