import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Tickets and events. Supply a profile with three objects and three stages. */
export type VenueRankProps = CompositionProps

const definition = {
  name: 'VenueRank',
  group: 'app-venue',
  title: 'Ranking | Tickets and events',
  preset: ['rank'],
} as const

export function VenueRankView(props: VenueRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
