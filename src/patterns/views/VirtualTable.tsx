import { PatternHost } from '../Pattern'
import type { RecordProps } from '../contracts'
import { renderRecord } from '../renderers'

/** Virtual registry. Pass records with unique IDs. The change handler receives selection and filter state. */
export type VirtualTableProps = RecordProps

const definition = {
  name: 'VirtualTable',
  group: 'data',
  title: 'Virtual registry',
}

export function VirtualTableView(props: VirtualTableProps) {
  return <PatternHost definition={definition} inputs={props} render={renderRecord} />
}
