import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Weekly regime. Override the default label and options through props. */
export type ScheduleWeekProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ScheduleWeek',
  group: 'home',
  title: 'Weekly regime',
  preset: ['multi', 'Watering', ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']],
} as const

export function ScheduleWeekView(props: ScheduleWeekProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
