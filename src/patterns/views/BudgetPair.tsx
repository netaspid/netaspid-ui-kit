import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Budget planning. Supply a profile with three objects and three stages. */
export type BudgetPairProps = CompositionProps

const definition = {
  name: 'BudgetPair',
  group: 'app-budget',
  title: 'Record comparison | Budget planning',
  preset: ['compare'],
} as const

export function BudgetPairView(props: BudgetPairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
