import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Tickets and events. Supply a profile with three objects and three stages. */
export type VenueRelationProps = CompositionProps

const definition = {
  name: 'VenueRelation',
  group: 'app-venue',
  title: 'Related item | Tickets and events',
  preset: ['relation'],
} as const

export function VenueRelationView(props: VenueRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
