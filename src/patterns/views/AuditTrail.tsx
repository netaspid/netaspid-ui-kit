import { PatternHost } from '../Pattern'
import type { RecordProps, ExportProps } from '../contracts'
import { renderRecord } from '../renderers'

/** Editing magazine. Pass records with unique IDs. The change handler receives selection and filter state. */
export type AuditTrailProps = RecordProps & ExportProps

const definition = {
  name: 'AuditTrail',
  group: 'data',
  title: 'Editing magazine',
}

export function AuditTrailView(props: AuditTrailProps) {
  return <PatternHost definition={definition} inputs={props} render={renderRecord} />
}
