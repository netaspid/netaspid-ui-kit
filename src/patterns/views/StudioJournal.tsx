import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Photo studios. Supply a profile with three objects and three stages. */
export type StudioJournalProps = CompositionProps

const definition = {
  name: 'StudioJournal',
  group: 'app-studio',
  title: 'Route history | Photo studios',
  preset: ['log'],
} as const

export function StudioJournalView(props: StudioJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
