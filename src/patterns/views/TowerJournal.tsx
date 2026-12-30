import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Telecom. Supply a profile with three objects and three stages. */
export type TowerJournalProps = CompositionProps

const definition = {
  name: 'TowerJournal',
  group: 'app-tower',
  title: 'Route history | Telecom',
  preset: ['log'],
} as const

export function TowerJournalView(props: TowerJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
