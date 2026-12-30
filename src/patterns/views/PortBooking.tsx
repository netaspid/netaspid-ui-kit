import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Maritime logistics. Supply a profile with three objects and three stages. */
export type PortBookingProps = CompositionProps

const definition = {
  name: 'PortBooking',
  group: 'app-port',
  title: 'Scheduled action | Maritime logistics',
  preset: ['plan'],
} as const

export function PortBookingView(props: PortBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
