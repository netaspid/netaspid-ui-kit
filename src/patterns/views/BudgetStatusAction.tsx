import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Budget planning. Supply a profile with three objects and three stages. */
export type BudgetStatusActionProps = CompositionProps

const definition = {
  name: 'BudgetStatusAction',
  group: 'app-budget',
  title: 'Status action | Budget planning',
  preset: ['action'],
} as const

export function BudgetStatusActionView(props: BudgetStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
