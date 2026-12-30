import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Share / Budget planning. Supply a profile with three objects and three stages. */
export type BudgetPercentInputProps = CompositionProps & NavigationProps

const definition = {
  name: 'BudgetPercentInput',
  group: 'app-budget',
  title: 'Share | Budget planning',
  preset: ['special1'],
} as const

export function BudgetPercentInputView(props: BudgetPercentInputProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
