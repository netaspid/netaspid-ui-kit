import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Tickets and events. Supply a profile with three objects and three stages. */
export type VenueBookingProps = CompositionProps

const definition = {
  name: 'VenueBooking',
  group: 'app-venue',
  title: 'Scheduled action | Tickets and events',
  preset: ['plan'],
} as const

export function VenueBookingView(props: VenueBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
