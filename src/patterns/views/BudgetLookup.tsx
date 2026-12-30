import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Budget planning. Supply a profile with three objects and three stages. */
export type BudgetLookupProps = CompositionProps

const definition = {
  name: 'BudgetLookup',
  group: 'app-budget',
  title: 'Item lookup | Budget planning',
  preset: ['finder'],
} as const

export function BudgetLookupView(props: BudgetLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
