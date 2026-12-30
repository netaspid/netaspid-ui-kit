import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / On-site service. Supply a profile with three objects and three stages. */
export type FieldBookingProps = CompositionProps

const definition = {
  name: 'FieldBooking',
  group: 'app-field',
  title: 'Scheduled action | On-site service',
  preset: ['plan'],
} as const

export function FieldBookingView(props: FieldBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
