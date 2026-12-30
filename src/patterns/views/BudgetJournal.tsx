import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Budget planning. Supply a profile with three objects and three stages. */
export type BudgetJournalProps = CompositionProps

const definition = {
  name: 'BudgetJournal',
  group: 'app-budget',
  title: 'Route history | Budget planning',
  preset: ['log'],
} as const

export function BudgetJournalView(props: BudgetJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
