import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Priority. Override the default label and options through props. */
export type PriorityPickerProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'PriorityPicker',
  group: 'patterns',
  title: 'Priority',
  preset: ['choice', 'Request', ['Low', 'Medium', 'Urgent']],
} as const

export function PriorityPickerView(props: PriorityPickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
