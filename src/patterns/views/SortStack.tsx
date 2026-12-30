import { PatternHost } from '../Pattern'
import type { RecordProps, ExportProps } from '../contracts'
import { renderRecord } from '../renderers'

/** Sorting by level. Pass records with unique IDs. The change handler receives selection and filter state. */
export type SortStackProps = RecordProps & ExportProps

const definition = {
  name: 'SortStack',
  group: 'data',
  title: 'Sorting by level',
}

export function SortStackView(props: SortStackProps) {
  return <PatternHost definition={definition} inputs={props} render={renderRecord} />
}
