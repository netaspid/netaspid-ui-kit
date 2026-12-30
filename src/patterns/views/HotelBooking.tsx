import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Hotels. Supply a profile with three objects and three stages. */
export type HotelBookingProps = CompositionProps

const definition = {
  name: 'HotelBooking',
  group: 'app-hotel',
  title: 'Scheduled action | Hotels',
  preset: ['plan'],
} as const

export function HotelBookingView(props: HotelBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
