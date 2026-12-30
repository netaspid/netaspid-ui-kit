import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Contracts. Supply a profile with three objects and three stages. */
export type ContractJournalProps = CompositionProps

const definition = {
  name: 'ContractJournal',
  group: 'app-contract',
  title: 'Route history | Contracts',
  preset: ['log'],
} as const

export function ContractJournalView(props: ContractJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
