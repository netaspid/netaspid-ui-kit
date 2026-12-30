import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Calendar / Tickets and events. Supply a profile with three objects and three stages. */
export type VenueCalendarGridProps = CompositionProps & NavigationProps

const definition = {
  name: 'VenueCalendarGrid',
  group: 'app-venue',
  title: 'Calendar | Tickets and events',
  preset: ['special1'],
} as const

export function VenueCalendarGridView(props: VenueCalendarGridProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
