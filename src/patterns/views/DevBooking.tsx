import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Development of software. Supply a profile with three objects and three stages. */
export type DevBookingProps = CompositionProps

const definition = {
  name: 'DevBooking',
  group: 'app-dev',
  title: 'Scheduled action | Development of software',
  preset: ['plan'],
} as const

export function DevBookingView(props: DevBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
