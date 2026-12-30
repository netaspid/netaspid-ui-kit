import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Real estate. Supply a profile with three objects and three stages. */
export type EstateBookingProps = CompositionProps

const definition = {
  name: 'EstateBooking',
  group: 'app-estate',
  title: 'Scheduled action | Real estate',
  preset: ['plan'],
} as const

export function EstateBookingView(props: EstateBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
