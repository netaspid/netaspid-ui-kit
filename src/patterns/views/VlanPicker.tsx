import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Network segment. Override the default label and options through props. */
export type VlanPickerProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'VlanPicker',
  group: 'infrastructure',
  title: 'Network segment',
  preset: ['select', 'Segment', ['120 | Service', '225 | Office', '510 | Laboratory']],
} as const

export function VlanPickerView(props: VlanPickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
