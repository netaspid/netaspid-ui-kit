import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Restaurant. Supply a profile with three objects and three stages. */
export type TableBookingProps = CompositionProps

const definition = {
  name: 'TableBooking',
  group: 'app-table',
  title: 'Scheduled action | Restaurant',
  preset: ['plan'],
} as const

export function TableBookingView(props: TableBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
