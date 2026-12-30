import { PatternHost } from '../Pattern'
import type { RecordProps } from '../contracts'
import { renderRecord } from '../renderers'

/** Hierarchy and outcome. Pass records with unique IDs. The change handler receives selection and filter state. */
export type TreeGridProps = RecordProps

const definition = {
  name: 'TreeGrid',
  group: 'data',
  title: 'Hierarchy and outcome',
}

export function TreeGridView(props: TreeGridProps) {
  return <PatternHost definition={definition} inputs={props} render={renderRecord} />
}
