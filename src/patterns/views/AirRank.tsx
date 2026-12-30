import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Air quality. Supply a profile with three objects and three stages. */
export type AirRankProps = CompositionProps

const definition = {
  name: 'AirRank',
  group: 'app-air',
  title: 'Ranking | Air quality',
  preset: ['rank'],
} as const

export function AirRankView(props: AirRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
