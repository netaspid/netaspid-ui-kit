import { PatternHost } from '../Pattern'
import type { RecordProps } from '../contracts'
import { renderRecord } from '../renderers'

/** Calendar records. Pass records with unique IDs. The change handler receives selection and filter state. */
export type DataCalendarProps = RecordProps

const definition = {
  name: 'DataCalendar',
  group: 'data',
  title: 'Calendar records',
}

export function DataCalendarView(props: DataCalendarProps) {
  return <PatternHost definition={definition} inputs={props} render={renderRecord} />
}
