import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Photo studios. Supply a profile with three objects and three stages. */
export type StudioBookingProps = CompositionProps

const definition = {
  name: 'StudioBooking',
  group: 'app-studio',
  title: 'Scheduled action | Photo studios',
  preset: ['plan'],
} as const

export function StudioBookingView(props: StudioBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
