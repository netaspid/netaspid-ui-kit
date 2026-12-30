import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Selection of staff. Override the default label and options through props. */
export type PersonPickerProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'PersonPicker',
  group: 'forms',
  title: 'Selection of staff',
  preset: ['person', 'Responsible', ['Anna Belova', 'Mira Lee', 'Ilya Mironov', 'Lev Orlov']],
} as const

export function PersonPickerView(props: PersonPickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
