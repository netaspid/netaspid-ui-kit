import { PatternHost } from '../Pattern'
import type { RecordProps } from '../contracts'
import { renderRecord } from '../renderers'

/** Fields vertically. Pass records with unique IDs. The change handler receives selection and filter state. */
export type TransposedGridProps = RecordProps

const definition = {
  name: 'TransposedGrid',
  group: 'data',
  title: 'Fields vertically',
}

export function TransposedGridView(props: TransposedGridProps) {
  return <PatternHost definition={definition} inputs={props} render={renderRecord} />
}
