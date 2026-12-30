import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Printing. Supply a profile with three objects and three stages. */
export type PrintBookingProps = CompositionProps

const definition = {
  name: 'PrintBooking',
  group: 'app-print',
  title: 'Scheduled action | Printing',
  preset: ['plan'],
} as const

export function PrintBookingView(props: PrintBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
