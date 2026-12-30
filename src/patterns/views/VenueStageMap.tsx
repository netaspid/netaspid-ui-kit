import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Tickets and events. Supply a profile with three objects and three stages. */
export type VenueStageMapProps = CompositionProps

const definition = {
  name: 'VenueStageMap',
  group: 'app-venue',
  title: 'Transition matrix | Tickets and events',
  preset: ['matrix'],
} as const

export function VenueStageMapView(props: VenueStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
