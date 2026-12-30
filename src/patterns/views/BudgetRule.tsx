import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Budget planning. Supply a profile with three objects and three stages. */
export type BudgetRuleProps = CompositionProps

const definition = {
  name: 'BudgetRule',
  group: 'app-budget',
  title: 'Selection rule | Budget planning',
  preset: ['filter'],
} as const

export function BudgetRuleView(props: BudgetRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
