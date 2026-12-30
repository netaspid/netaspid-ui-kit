import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / The railway. Supply a profile with three objects and three stages. */
export type RailJournalProps = CompositionProps

const definition = {
  name: 'RailJournal',
  group: 'app-rail',
  title: 'Route history | The railway',
  preset: ['log'],
} as const

export function RailJournalView(props: RailJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
