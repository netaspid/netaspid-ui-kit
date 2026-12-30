import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Advertising agency. Supply a profile with three objects and three stages. */
export type PitchJournalProps = CompositionProps

const definition = {
  name: 'PitchJournal',
  group: 'app-pitch',
  title: 'Route history | Advertising agency',
  preset: ['log'],
} as const

export function PitchJournalView(props: PitchJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
