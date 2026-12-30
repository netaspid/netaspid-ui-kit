import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Structure / Budget planning. Supply a profile with three objects and three stages. */
export type BudgetCapacitySegmentsProps = CompositionProps & NavigationProps

const definition = {
  name: 'BudgetCapacitySegments',
  group: 'app-budget',
  title: 'Structure | Budget planning',
  preset: ['special3'],
} as const

export function BudgetCapacitySegmentsView(props: BudgetCapacitySegmentsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
