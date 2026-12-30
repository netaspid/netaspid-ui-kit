import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Timeline / Tickets and events. Supply a profile with three objects and three stages. */
export type VenueResourceTimelineProps = CompositionProps & NavigationProps

const definition = {
  name: 'VenueResourceTimeline',
  group: 'app-venue',
  title: 'Timeline | Tickets and events',
  preset: ['special3'],
} as const

export function VenueResourceTimelineView(props: VenueResourceTimelineProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
