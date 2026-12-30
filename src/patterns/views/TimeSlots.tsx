import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Time slots. Override the default label and options through props. */
export type TimeSlotsProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'TimeSlots',
  group: 'forms',
  title: 'Time slots',
  preset: ['picker', 'Meeting', ['10:00', '10:30', '11:00', '13:00', '14:30', '15:30']],
} as const

export function TimeSlotsView(props: TimeSlotsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
