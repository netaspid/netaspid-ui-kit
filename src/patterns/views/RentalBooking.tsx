import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Rental of equipment. Supply a profile with three objects and three stages. */
export type RentalBookingProps = CompositionProps

const definition = {
  name: 'RentalBooking',
  group: 'app-rental',
  title: 'Scheduled action | Rental of equipment',
  preset: ['plan'],
} as const

export function RentalBookingView(props: RentalBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
