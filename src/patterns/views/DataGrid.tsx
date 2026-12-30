import { PatternHost } from '../Pattern'
import type { RecordProps, ExportProps } from '../contracts'
import { renderRecord } from '../renderers'

/** Sortable data grid. Pass records with unique IDs. The change handler receives selection and filter state. */
export type DataGridProps = RecordProps & ExportProps

const definition = {
  name: 'DataGrid',
  group: 'data',
  title: 'Sortable data grid',
}

export function DataGridView(props: DataGridProps) {
  return <PatternHost definition={definition} inputs={props} render={renderRecord} />
}
