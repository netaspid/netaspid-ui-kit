import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Schedule. Override the default label and options through props. */
export type CalendarAgendaProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'CalendarAgenda',
  group: 'patterns',
  title: 'Schedule',
  preset: ['feed', 'Meetings', ['Call', 'Bridging', 'Presentation', 'Report', 'Dinner']],
} as const

export function CalendarAgendaView(props: CalendarAgendaProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
