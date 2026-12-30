import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Budget planning. Supply a profile with three objects and three stages. */
export type BudgetStageFacetProps = CompositionProps

const definition = {
  name: 'BudgetStageFacet',
  group: 'app-budget',
  title: 'Stage filter | Budget planning',
  preset: ['facet'],
} as const

export function BudgetStageFacetView(props: BudgetStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
