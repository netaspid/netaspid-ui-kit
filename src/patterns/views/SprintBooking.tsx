import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Team resources. Supply a profile with three objects and three stages. */
export type SprintBookingProps = CompositionProps

const definition = {
  name: 'SprintBooking',
  group: 'app-sprint',
  title: 'Scheduled action | Team resources',
  preset: ['plan'],
} as const

export function SprintBookingView(props: SprintBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
