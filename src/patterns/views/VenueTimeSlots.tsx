import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Slots / Tickets and events. Supply a profile with three objects and three stages. */
export type VenueTimeSlotsProps = CompositionProps & NavigationProps

const definition = {
  name: 'VenueTimeSlots',
  group: 'app-venue',
  title: 'Slots | Tickets and events',
  preset: ['special0'],
} as const

export function VenueTimeSlotsView(props: VenueTimeSlotsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
