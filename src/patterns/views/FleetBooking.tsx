import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Fleet management. Supply a profile with three objects and three stages. */
export type FleetBookingProps = CompositionProps

const definition = {
  name: 'FleetBooking',
  group: 'app-fleet',
  title: 'Scheduled action | Fleet management',
  preset: ['plan'],
} as const

export function FleetBookingView(props: FleetBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
