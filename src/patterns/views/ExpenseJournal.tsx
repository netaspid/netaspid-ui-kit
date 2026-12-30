import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Advance reports. Supply a profile with three objects and three stages. */
export type ExpenseJournalProps = CompositionProps

const definition = {
  name: 'ExpenseJournal',
  group: 'app-expense',
  title: 'Route history | Advance reports',
  preset: ['log'],
} as const

export function ExpenseJournalView(props: ExpenseJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
