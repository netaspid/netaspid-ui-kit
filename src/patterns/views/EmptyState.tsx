import { PatternHost } from '../Pattern'
import type { RecordProps } from '../contracts'
import { renderRecord } from '../renderers'

/** Empty sampling. Pass records with unique IDs. The change handler receives selection and filter state. */
export type EmptyStateProps = RecordProps

const definition = {
  name: 'EmptyState',
  group: 'data',
  title: 'Empty sampling',
}

export function EmptyStateView(props: EmptyStateProps) {
  return <PatternHost definition={definition} inputs={props} render={renderRecord} />
}
