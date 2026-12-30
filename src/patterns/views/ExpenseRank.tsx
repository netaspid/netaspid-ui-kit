import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Advance reports. Supply a profile with three objects and three stages. */
export type ExpenseRankProps = CompositionProps

const definition = {
  name: 'ExpenseRank',
  group: 'app-expense',
  title: 'Ranking | Advance reports',
  preset: ['rank'],
} as const

export function ExpenseRankView(props: ExpenseRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
