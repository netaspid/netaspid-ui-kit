import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Air quality. Supply a profile with three objects and three stages. */
export type AirBookingProps = CompositionProps

const definition = {
  name: 'AirBooking',
  group: 'app-air',
  title: 'Scheduled action | Air quality',
  preset: ['plan'],
} as const

export function AirBookingView(props: AirBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
