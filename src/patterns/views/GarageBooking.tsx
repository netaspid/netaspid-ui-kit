import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Autoservice. Supply a profile with three objects and three stages. */
export type GarageBookingProps = CompositionProps

const definition = {
  name: 'GarageBooking',
  group: 'app-garage',
  title: 'Scheduled action | Autoservice',
  preset: ['plan'],
} as const

export function GarageBookingView(props: GarageBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
