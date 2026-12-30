import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Warehouse and equipment. Supply a profile with three objects and three stages. */
export type FulfillBookingProps = CompositionProps

const definition = {
  name: 'FulfillBooking',
  group: 'app-fulfill',
  title: 'Scheduled action | Warehouse and equipment',
  preset: ['plan'],
} as const

export function FulfillBookingView(props: FulfillBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
