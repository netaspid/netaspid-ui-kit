import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Relocations. Supply a profile with three objects and three stages. */
export type MoveJournalProps = CompositionProps

const definition = {
  name: 'MoveJournal',
  group: 'app-move',
  title: 'Route history | Relocations',
  preset: ['log'],
} as const

export function MoveJournalView(props: MoveJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
