import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Tickets and events. Supply a profile with three objects and three stages. */
export type VenueSelectionTotalProps = CompositionProps

const definition = {
  name: 'VenueSelectionTotal',
  group: 'app-venue',
  title: 'Selection total | Tickets and events',
  preset: ['sum'],
} as const

export function VenueSelectionTotalView(props: VenueSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
