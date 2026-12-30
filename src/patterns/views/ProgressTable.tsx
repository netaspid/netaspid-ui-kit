import { PatternHost } from '../Pattern'
import type { RecordProps } from '../contracts'
import { renderRecord } from '../renderers'

/** Table of implementation. Pass records with unique IDs. The change handler receives selection and filter state. */
export type ProgressTableProps = RecordProps

const definition = {
  name: 'ProgressTable',
  group: 'data',
  title: 'Table of implementation',
}

export function ProgressTableView(props: ProgressTableProps) {
  return <PatternHost definition={definition} inputs={props} render={renderRecord} />
}
