import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Package size / Budget planning. Supply a profile with three objects and three stages. */
export type BudgetQuantityStepperProps = CompositionProps & NavigationProps

const definition = {
  name: 'BudgetQuantityStepper',
  group: 'app-budget',
  title: 'Package size | Budget planning',
  preset: ['special0'],
} as const

export function BudgetQuantityStepperView(props: BudgetQuantityStepperProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
