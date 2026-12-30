import { PatternHost } from '../Pattern'
import type { RecordProps } from '../contracts'
import { renderRecord } from '../renderers'

/** Match check. Pass records with unique IDs. The change handler receives selection and filter state. */
export type DeduplicationProps = RecordProps

const definition = {
  name: 'Deduplication',
  group: 'data',
  title: 'Match check',
}

export function DeduplicationView(props: DeduplicationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderRecord} />
}
