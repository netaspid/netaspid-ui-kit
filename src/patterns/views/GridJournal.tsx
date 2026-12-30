import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / The power grid. Supply a profile with three objects and three stages. */
export type GridJournalProps = CompositionProps

const definition = {
  name: 'GridJournal',
  group: 'app-grid',
  title: 'Route history | The power grid',
  preset: ['log'],
} as const

export function GridJournalView(props: GridJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
