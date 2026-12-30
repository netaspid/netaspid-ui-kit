import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Budget planning. Supply a profile with three objects and three stages. */
export type BudgetProjectionProps = CompositionProps

const definition = {
  name: 'BudgetProjection',
  group: 'app-budget',
  title: 'Period forecast | Budget planning',
  preset: ['forecast'],
} as const

export function BudgetProjectionView(props: BudgetProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
