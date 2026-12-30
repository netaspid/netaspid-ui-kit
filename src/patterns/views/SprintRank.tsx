import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Team resources. Supply a profile with three objects and three stages. */
export type SprintRankProps = CompositionProps

const definition = {
  name: 'SprintRank',
  group: 'app-sprint',
  title: 'Ranking | Team resources',
  preset: ['rank'],
} as const

export function SprintRankView(props: SprintRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
