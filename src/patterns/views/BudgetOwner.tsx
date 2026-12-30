import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Budget planning. Supply a profile with three objects and three stages. */
export type BudgetOwnerProps = CompositionProps

const definition = {
  name: 'BudgetOwner',
  group: 'app-budget',
  title: 'Assignee selection | Budget planning',
  preset: ['assign'],
} as const

export function BudgetOwnerView(props: BudgetOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
