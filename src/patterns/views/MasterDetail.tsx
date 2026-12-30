import { PatternHost } from '../Pattern'
import type { RecordProps, ExportProps } from '../contracts'
import { renderRecord } from '../renderers'

/** Two related areas. Pass records with unique IDs. The change handler receives selection and filter state. */
export type MasterDetailProps = RecordProps & ExportProps

const definition = {
  name: 'MasterDetail',
  group: 'data',
  title: 'Two related areas',
}

export function MasterDetailView(props: MasterDetailProps) {
  return <PatternHost definition={definition} inputs={props} render={renderRecord} />
}
