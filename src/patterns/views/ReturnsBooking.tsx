import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Reverse logistics. Supply a profile with three objects and three stages. */
export type ReturnsBookingProps = CompositionProps

const definition = {
  name: 'ReturnsBooking',
  group: 'app-returns',
  title: 'Scheduled action | Reverse logistics',
  preset: ['plan'],
} as const

export function ReturnsBookingView(props: ReturnsBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
