import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Media planning. Supply a profile with three objects and three stages. */
export type MediaBookingProps = CompositionProps

const definition = {
  name: 'MediaBooking',
  group: 'app-media',
  title: 'Scheduled action | Media planning',
  preset: ['plan'],
} as const

export function MediaBookingView(props: MediaBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
