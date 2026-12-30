import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / The railway. Supply a profile with three objects and three stages. */
export type RailRankProps = CompositionProps

const definition = {
  name: 'RailRank',
  group: 'app-rail',
  title: 'Ranking | The railway',
  preset: ['rank'],
} as const

export function RailRankView(props: RailRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
