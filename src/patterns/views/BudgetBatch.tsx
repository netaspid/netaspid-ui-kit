import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Budget planning. Supply a profile with three objects and three stages. */
export type BudgetBatchProps = CompositionProps

const definition = {
  name: 'BudgetBatch',
  group: 'app-budget',
  title: 'Batch operation | Budget planning',
  preset: ['bulk'],
} as const

export function BudgetBatchView(props: BudgetBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
