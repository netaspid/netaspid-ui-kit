import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Solar power. Supply a profile with three objects and three stages. */
export type SolarRankProps = CompositionProps

const definition = {
  name: 'SolarRank',
  group: 'app-solar',
  title: 'Ranking | Solar power',
  preset: ['rank'],
} as const

export function SolarRankView(props: SolarRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
