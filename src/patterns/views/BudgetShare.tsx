import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Budget planning. Supply a profile with three objects and three stages. */
export type BudgetShareProps = CompositionProps

const definition = {
  name: 'BudgetShare',
  group: 'app-budget',
  title: 'Metric breakdown | Budget planning',
  preset: ['split'],
} as const

export function BudgetShareView(props: BudgetShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
