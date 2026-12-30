import { PatternHost } from '../Pattern'
import type { RecordProps, ExportProps } from '../contracts'
import { renderRecord } from '../renderers'

/** Column management. Pass records with unique IDs. The change handler receives selection and filter state. */
export type ColumnChooserProps = RecordProps & ExportProps

const definition = {
  name: 'ColumnChooser',
  group: 'data',
  title: 'Column management',
}

export function ColumnChooserView(props: ColumnChooserProps) {
  return <PatternHost definition={definition} inputs={props} render={renderRecord} />
}
