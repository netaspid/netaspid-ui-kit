import { PatternHost } from '../Pattern'
import type { RecordProps } from '../contracts'
import { renderRecord } from '../renderers'

/** Summary table. Pass records with unique IDs. The change handler receives selection and filter state. */
export type PivotGridProps = RecordProps

const definition = {
  name: 'PivotGrid',
  group: 'data',
  title: 'Summary table',
}

export function PivotGridView(props: PivotGridProps) {
  return <PatternHost definition={definition} inputs={props} render={renderRecord} />
}
