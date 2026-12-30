import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Salons and services. Supply a profile with three objects and three stages. */
export type SalonBookingProps = CompositionProps

const definition = {
  name: 'SalonBooking',
  group: 'app-salon',
  title: 'Scheduled action | Salons and services',
  preset: ['plan'],
} as const

export function SalonBookingView(props: SalonBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
