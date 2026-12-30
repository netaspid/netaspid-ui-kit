import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Designing. Supply a profile with three objects and three stages. */
export type DesignBookingProps = CompositionProps

const definition = {
  name: 'DesignBooking',
  group: 'app-design',
  title: 'Scheduled action | Designing',
  preset: ['plan'],
} as const

export function DesignBookingView(props: DesignBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
