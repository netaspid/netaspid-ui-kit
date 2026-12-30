import { PatternHost } from '../Pattern'
import type { RecordProps } from '../contracts'
import { renderRecord } from '../renderers'

/** Timeline of the project. Pass records with unique IDs. The change handler receives selection and filter state. */
export type TimelineProps = RecordProps

const definition = {
  name: 'Timeline',
  group: 'data',
  title: 'Timeline of the project',
}

export function TimelineView(props: TimelineProps) {
  return <PatternHost definition={definition} inputs={props} render={renderRecord} />
}
