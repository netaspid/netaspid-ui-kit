import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Budget planning. Supply a profile with three objects and three stages. */
export type BudgetChecklistProps = CompositionProps

const definition = {
  name: 'BudgetChecklist',
  group: 'app-budget',
  title: 'Completeness check | Budget planning',
  preset: ['quality'],
} as const

export function BudgetChecklistView(props: BudgetChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
