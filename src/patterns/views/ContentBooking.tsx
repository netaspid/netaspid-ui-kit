import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Editorial. Supply a profile with three objects and three stages. */
export type ContentBookingProps = CompositionProps

const definition = {
  name: 'ContentBooking',
  group: 'app-content',
  title: 'Scheduled action | Editorial',
  preset: ['plan'],
} as const

export function ContentBookingView(props: ContentBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
