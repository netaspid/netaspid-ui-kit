import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Procurement. Supply a profile with three objects and three stages. */
export type SupplyBookingProps = CompositionProps

const definition = {
  name: 'SupplyBooking',
  group: 'app-supply',
  title: 'Scheduled action | Procurement',
  preset: ['plan'],
} as const

export function SupplyBookingView(props: SupplyBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
