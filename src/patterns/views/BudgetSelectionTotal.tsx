import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Budget planning. Supply a profile with three objects and three stages. */
export type BudgetSelectionTotalProps = CompositionProps

const definition = {
  name: 'BudgetSelectionTotal',
  group: 'app-budget',
  title: 'Selection total | Budget planning',
  preset: ['sum'],
} as const

export function BudgetSelectionTotalView(props: BudgetSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
