import { PatternHost } from '../Pattern'
import type { RecordProps, ExportProps } from '../contracts'
import { renderRecord } from '../renderers'

/** Enclosed entry. Pass records with unique IDs. The change handler receives selection and filter state. */
export type RowExpansionProps = RecordProps & ExportProps

const definition = {
  name: 'RowExpansion',
  group: 'data',
  title: 'Enclosed entry',
}

export function RowExpansionView(props: RowExpansionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderRecord} />
}
