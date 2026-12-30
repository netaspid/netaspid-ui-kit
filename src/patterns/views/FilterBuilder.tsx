import { PatternHost } from '../Pattern'
import type { RecordProps, ExportProps } from '../contracts'
import { renderRecord } from '../renderers'

/** Condition designer. Pass records with unique IDs. The change handler receives selection and filter state. */
export type FilterBuilderProps = RecordProps & ExportProps

const definition = {
  name: 'FilterBuilder',
  group: 'data',
  title: 'Condition designer',
}

export function FilterBuilderView(props: FilterBuilderProps) {
  return <PatternHost definition={definition} inputs={props} render={renderRecord} />
}
