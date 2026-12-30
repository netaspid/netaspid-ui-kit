import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Team resources. Supply a profile with three objects and three stages. */
export type SprintJournalProps = CompositionProps

const definition = {
  name: 'SprintJournal',
  group: 'app-sprint',
  title: 'Route history | Team resources',
  preset: ['log'],
} as const

export function SprintJournalView(props: SprintJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
