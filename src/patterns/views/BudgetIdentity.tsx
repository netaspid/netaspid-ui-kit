import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Budget planning. Supply a profile with three objects and three stages. */
export type BudgetIdentityProps = CompositionProps

const definition = {
  name: 'BudgetIdentity',
  group: 'app-budget',
  title: 'Item details | Budget planning',
  preset: ['identity'],
} as const

export function BudgetIdentityView(props: BudgetIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
