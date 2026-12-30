import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Budget planning. Supply a profile with three objects and three stages. */
export type BudgetRelationProps = CompositionProps

const definition = {
  name: 'BudgetRelation',
  group: 'app-budget',
  title: 'Related item | Budget planning',
  preset: ['relation'],
} as const

export function BudgetRelationView(props: BudgetRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
