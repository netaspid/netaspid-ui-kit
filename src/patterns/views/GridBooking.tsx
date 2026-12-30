import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / The power grid. Supply a profile with three objects and three stages. */
export type GridBookingProps = CompositionProps

const definition = {
  name: 'GridBooking',
  group: 'app-grid',
  title: 'Scheduled action | The power grid',
  preset: ['plan'],
} as const

export function GridBookingView(props: GridBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
