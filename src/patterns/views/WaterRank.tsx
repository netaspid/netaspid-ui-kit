import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Water supply. Supply a profile with three objects and three stages. */
export type WaterRankProps = CompositionProps

const definition = {
  name: 'WaterRank',
  group: 'app-water',
  title: 'Ranking | Water supply',
  preset: ['rank'],
} as const

export function WaterRankView(props: WaterRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
