import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Advertising agency. Supply a profile with three objects and three stages. */
export type PitchRankProps = CompositionProps

const definition = {
  name: 'PitchRank',
  group: 'app-pitch',
  title: 'Ranking | Advertising agency',
  preset: ['rank'],
} as const

export function PitchRankView(props: PitchRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
