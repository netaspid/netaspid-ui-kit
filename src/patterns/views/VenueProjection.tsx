import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Tickets and events. Supply a profile with three objects and three stages. */
export type VenueProjectionProps = CompositionProps

const definition = {
  name: 'VenueProjection',
  group: 'app-venue',
  title: 'Period forecast | Tickets and events',
  preset: ['forecast'],
} as const

export function VenueProjectionView(props: VenueProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
