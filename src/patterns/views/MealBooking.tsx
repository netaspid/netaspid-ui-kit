import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Delivery of food. Supply a profile with three objects and three stages. */
export type MealBookingProps = CompositionProps

const definition = {
  name: 'MealBooking',
  group: 'app-meal',
  title: 'Scheduled action | Delivery of food',
  preset: ['plan'],
} as const

export function MealBookingView(props: MealBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
