import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Choice of negotiation. Override the default label and options through props. */
export type RoomSelectorProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'RoomSelector',
  group: 'patterns',
  title: 'Choice of negotiation',
  preset: ['map', 'Office', ['South', 'North', 'East']],
} as const

export function RoomSelectorView(props: RoomSelectorProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
