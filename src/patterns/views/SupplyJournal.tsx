import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Procurement. Supply a profile with three objects and three stages. */
export type SupplyJournalProps = CompositionProps

const definition = {
  name: 'SupplyJournal',
  group: 'app-supply',
  title: 'Route history | Procurement',
  preset: ['log'],
} as const

export function SupplyJournalView(props: SupplyJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
