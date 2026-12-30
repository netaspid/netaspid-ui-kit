import { PatternHost } from '../Pattern'
import type { RecordProps, ExportProps } from '../contracts'
import { renderRecord } from '../renderers'

/** Outcome of allocation. Pass records with unique IDs. The change handler receives selection and filter state. */
export type SelectionSummaryProps = RecordProps & ExportProps

const definition = {
  name: 'SelectionSummary',
  group: 'data',
  title: 'Outcome of allocation',
}

export function SelectionSummaryView(props: SelectionSummaryProps) {
  return <PatternHost definition={definition} inputs={props} render={renderRecord} />
}
