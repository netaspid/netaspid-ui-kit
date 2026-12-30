import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Tickets and events. Supply a profile with three objects and three stages. */
export type VenueShareProps = CompositionProps

const definition = {
  name: 'VenueShare',
  group: 'app-venue',
  title: 'Metric breakdown | Tickets and events',
  preset: ['split'],
} as const

export function VenueShareView(props: VenueShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
