import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Budget planning. Supply a profile with three objects and three stages. */
export type BudgetRankProps = CompositionProps

const definition = {
  name: 'BudgetRank',
  group: 'app-budget',
  title: 'Ranking | Budget planning',
  preset: ['rank'],
} as const

export function BudgetRankView(props: BudgetRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
