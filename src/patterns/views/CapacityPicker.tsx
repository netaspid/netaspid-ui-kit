import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Capacity. Override the default label and options through props. */
export type CapacityPickerProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'CapacityPicker',
  group: 'patterns',
  title: 'Capacity',
  preset: ['qty', 'Guests', ['users']],
} as const

export function CapacityPickerView(props: CapacityPickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
