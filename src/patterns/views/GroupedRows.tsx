import { PatternHost } from '../Pattern'
import type { RecordProps } from '../contracts'
import { renderRecord } from '../renderers'

/** Table sections. Pass records with unique IDs. The change handler receives selection and filter state. */
export type GroupedRowsProps = RecordProps

const definition = {
  name: 'GroupedRows',
  group: 'data',
  title: 'Table sections',
}

export function GroupedRowsView(props: GroupedRowsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderRecord} />
}
