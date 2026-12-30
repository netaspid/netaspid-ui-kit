import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Telecom. Supply a profile with three objects and three stages. */
export type TowerRankProps = CompositionProps

const definition = {
  name: 'TowerRank',
  group: 'app-tower',
  title: 'Ranking | Telecom',
  preset: ['rank'],
} as const

export function TowerRankView(props: TowerRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
