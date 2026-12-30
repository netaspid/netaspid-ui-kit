import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Year of report. Override the default label and options through props. */
export type YearPickerProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'YearPicker',
  group: 'forms',
  title: 'Year of report',
  preset: ['picker', 'Fiscal year', ['2024', '2025', '2026', '2027', '2028']],
} as const

export function YearPickerView(props: YearPickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
