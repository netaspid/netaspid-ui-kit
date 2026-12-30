import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Executive. Override the default label and options through props. */
export type AssigneePickerProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'AssigneePicker',
  group: 'patterns',
  title: 'Executive',
  preset: ['person', 'The challenge', ['Ilya Mironov', 'Anna Belova', 'Lev Orlov']],
} as const

export function AssigneePickerView(props: AssigneePickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
