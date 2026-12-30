import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Budget planning. Supply a profile with three objects and three stages. */
export type BudgetSignalProps = CompositionProps

const definition = {
  name: 'BudgetSignal',
  group: 'app-budget',
  title: 'Analytics dashboard | Budget planning',
  preset: ['trend'],
} as const

export function BudgetSignalView(props: BudgetSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
