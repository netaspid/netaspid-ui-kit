import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Restaurant. Supply a profile with three objects and three stages. */
export type TableJournalProps = CompositionProps

const definition = {
  name: 'TableJournal',
  group: 'app-table',
  title: 'Route history | Restaurant',
  preset: ['log'],
} as const

export function TableJournalView(props: TableJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
