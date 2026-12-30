import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Heating mode. Override the default label and options through props. */
export type HeatingScheduleProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'HeatingSchedule',
  group: 'home',
  title: 'Heating mode',
  preset: ['picker', 'Start', ['6:30', '8:00', '10:00', '12:30']],
} as const

export function HeatingScheduleView(props: HeatingScheduleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
