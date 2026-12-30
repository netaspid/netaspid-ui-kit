import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Negotiating. Supply a profile with three objects and three stages. */
export type MeetJournalProps = CompositionProps

const definition = {
  name: 'MeetJournal',
  group: 'app-meet',
  title: 'Route history | Negotiating',
  preset: ['log'],
} as const

export function MeetJournalView(props: MeetJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
