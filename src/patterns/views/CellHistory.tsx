import { PatternHost } from '../Pattern'
import type { RecordProps } from '../contracts'
import { renderRecord } from '../renderers'

/** History of significance. Pass records with unique IDs. The change handler receives selection and filter state. */
export type CellHistoryProps = RecordProps

const definition = {
  name: 'CellHistory',
  group: 'data',
  title: 'History of significance',
}

export function CellHistoryView(props: CellHistoryProps) {
  return <PatternHost definition={definition} inputs={props} render={renderRecord} />
}
