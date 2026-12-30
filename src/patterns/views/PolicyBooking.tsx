import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Insurance. Supply a profile with three objects and three stages. */
export type PolicyBookingProps = CompositionProps

const definition = {
  name: 'PolicyBooking',
  group: 'app-policy',
  title: 'Scheduled action | Insurance',
  preset: ['plan'],
} as const

export function PolicyBookingView(props: PolicyBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
