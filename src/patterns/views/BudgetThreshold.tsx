import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Budget planning. Supply a profile with three objects and three stages. */
export type BudgetThresholdProps = CompositionProps

const definition = {
  name: 'BudgetThreshold',
  group: 'app-budget',
  title: 'Threshold check | Budget planning',
  preset: ['limit'],
} as const

export function BudgetThresholdView(props: BudgetThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
