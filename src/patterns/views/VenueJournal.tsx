import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Tickets and events. Supply a profile with three objects and three stages. */
export type VenueJournalProps = CompositionProps

const definition = {
  name: 'VenueJournal',
  group: 'app-venue',
  title: 'Route history | Tickets and events',
  preset: ['log'],
} as const

export function VenueJournalView(props: VenueJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
