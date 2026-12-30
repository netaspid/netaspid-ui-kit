import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Courier delivery. Supply a profile with three objects and three stages. */
export type CourierBookingProps = CompositionProps

const definition = {
  name: 'CourierBooking',
  group: 'app-courier',
  title: 'Scheduled action | Courier delivery',
  preset: ['plan'],
} as const

export function CourierBookingView(props: CourierBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
