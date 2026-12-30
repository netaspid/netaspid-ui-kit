import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Tickets and events. Supply a profile with three objects and three stages. */
export type VenueOwnerProps = CompositionProps

const definition = {
  name: 'VenueOwner',
  group: 'app-venue',
  title: 'Assignee selection | Tickets and events',
  preset: ['assign'],
} as const

export function VenueOwnerView(props: VenueOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
