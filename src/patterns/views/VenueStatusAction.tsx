import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Tickets and events. Supply a profile with three objects and three stages. */
export type VenueStatusActionProps = CompositionProps

const definition = {
  name: 'VenueStatusAction',
  group: 'app-venue',
  title: 'Status action | Tickets and events',
  preset: ['action'],
} as const

export function VenueStatusActionView(props: VenueStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
