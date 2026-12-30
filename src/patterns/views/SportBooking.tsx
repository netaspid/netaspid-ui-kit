import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Sports clubs. Supply a profile with three objects and three stages. */
export type SportBookingProps = CompositionProps

const definition = {
  name: 'SportBooking',
  group: 'app-sport',
  title: 'Scheduled action | Sports clubs',
  preset: ['plan'],
} as const

export function SportBookingView(props: SportBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
