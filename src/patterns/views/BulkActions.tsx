import { PatternHost } from '../Pattern'
import type { RecordProps, ExportProps } from '../contracts'
import { renderRecord } from '../renderers'

/** Sampling activities. Pass records with unique IDs. The change handler receives selection and filter state. */
export type BulkActionsProps = RecordProps & ExportProps

const definition = {
  name: 'BulkActions',
  group: 'data',
  title: 'Sampling activities',
}

export function BulkActionsView(props: BulkActionsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderRecord} />
}
