import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Budget planning. Supply a profile with three objects and three stages. */
export type BudgetBookingProps = CompositionProps

const definition = {
  name: 'BudgetBooking',
  group: 'app-budget',
  title: 'Scheduled action | Budget planning',
  preset: ['plan'],
} as const

export function BudgetBookingView(props: BudgetBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
