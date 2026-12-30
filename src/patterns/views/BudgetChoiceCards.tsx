import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Regime / Budget planning. Supply a profile with three objects and three stages. */
export type BudgetChoiceCardsProps = CompositionProps & NavigationProps

const definition = {
  name: 'BudgetChoiceCards',
  group: 'app-budget',
  title: 'Regime | Budget planning',
  preset: ['special5'],
} as const

export function BudgetChoiceCardsView(props: BudgetChoiceCardsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
