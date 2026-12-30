import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / The railway. Supply a profile with three objects and three stages. */
export type RailBookingProps = CompositionProps

const definition = {
  name: 'RailBooking',
  group: 'app-rail',
  title: 'Scheduled action | The railway',
  preset: ['plan'],
} as const

export function RailBookingView(props: RailBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
