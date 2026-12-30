import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Negotiating. Supply a profile with three objects and three stages. */
export type MeetBookingProps = CompositionProps

const definition = {
  name: 'MeetBooking',
  group: 'app-meet',
  title: 'Scheduled action | Negotiating',
  preset: ['plan'],
} as const

export function MeetBookingView(props: MeetBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
