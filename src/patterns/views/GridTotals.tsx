import { PatternHost } from '../Pattern'
import type { RecordProps } from '../contracts'
import { renderRecord } from '../renderers'

/** Line of outcome. Pass records with unique IDs. The change handler receives selection and filter state. */
export type GridTotalsProps = RecordProps

const definition = {
  name: 'GridTotals',
  group: 'data',
  title: 'Line of outcome',
}

export function GridTotalsView(props: GridTotalsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderRecord} />
}
