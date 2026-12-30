import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Budget planning. Supply a profile with three objects and three stages. */
export type BudgetMetricProps = CompositionProps

const definition = {
  name: 'BudgetMetric',
  group: 'app-budget',
  title: 'Period indicator | Budget planning',
  preset: ['metric'],
} as const

export function BudgetMetricView(props: BudgetMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
