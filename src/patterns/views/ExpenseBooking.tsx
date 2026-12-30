import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Advance reports. Supply a profile with three objects and three stages. */
export type ExpenseBookingProps = CompositionProps

const definition = {
  name: 'ExpenseBooking',
  group: 'app-expense',
  title: 'Scheduled action | Advance reports',
  preset: ['plan'],
} as const

export function ExpenseBookingView(props: ExpenseBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
