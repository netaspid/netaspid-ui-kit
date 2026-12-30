import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Parking. Supply a profile with three objects and three stages. */
export type ParkingBookingProps = CompositionProps

const definition = {
  name: 'ParkingBooking',
  group: 'app-parking',
  title: 'Scheduled action | Parking',
  preset: ['plan'],
} as const

export function ParkingBookingView(props: ParkingBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
