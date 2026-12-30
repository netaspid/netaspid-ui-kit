import { PatternHost } from '../Pattern'
import type { RecordProps, ExportProps } from '../contracts'
import { renderRecord } from '../renderers'

/** Fixed records. Pass records with unique IDs. The change handler receives selection and filter state. */
export type PinnedRowsProps = RecordProps & ExportProps

const definition = {
  name: 'PinnedRows',
  group: 'data',
  title: 'Fixed records',
}

export function PinnedRowsView(props: PinnedRowsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderRecord} />
}
