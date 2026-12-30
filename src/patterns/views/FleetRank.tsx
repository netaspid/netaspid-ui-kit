import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Fleet management. Supply a profile with three objects and three stages. */
export type FleetRankProps = CompositionProps

const definition = {
  name: 'FleetRank',
  group: 'app-fleet',
  title: 'Ranking | Fleet management',
  preset: ['rank'],
} as const

export function FleetRankView(props: FleetRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
