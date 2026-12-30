import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Regulator / Budget planning. Supply a profile with three objects and three stages. */
export type BudgetFanSpeedProps = CompositionProps & NavigationProps

const definition = {
  name: 'BudgetFanSpeed',
  group: 'app-budget',
  title: 'Regulator | Budget planning',
  preset: ['special4'],
} as const

export function BudgetFanSpeedView(props: BudgetFanSpeedProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
