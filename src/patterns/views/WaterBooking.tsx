import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Water supply. Supply a profile with three objects and three stages. */
export type WaterBookingProps = CompositionProps

const definition = {
  name: 'WaterBooking',
  group: 'app-water',
  title: 'Scheduled action | Water supply',
  preset: ['plan'],
} as const

export function WaterBookingView(props: WaterBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
