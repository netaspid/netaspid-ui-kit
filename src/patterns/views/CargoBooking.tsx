import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Transportation. Supply a profile with three objects and three stages. */
export type CargoBookingProps = CompositionProps

const definition = {
  name: 'CargoBooking',
  group: 'app-cargo',
  title: 'Scheduled action | Transportation',
  preset: ['plan'],
} as const

export function CargoBookingView(props: CargoBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
