import { PatternHost } from '../Pattern'
import type { RecordProps } from '../contracts'
import { renderRecord } from '../renderers'

/** The flow of events. Pass records with unique IDs. The change handler receives selection and filter state. */
export type LogViewerProps = RecordProps

const definition = {
  name: 'LogViewer',
  group: 'data',
  title: 'The flow of events',
}

export function LogViewerView(props: LogViewerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderRecord} />
}
