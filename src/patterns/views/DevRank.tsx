import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Development of software. Supply a profile with three objects and three stages. */
export type DevRankProps = CompositionProps

const definition = {
  name: 'DevRank',
  group: 'app-dev',
  title: 'Ranking | Development of software',
  preset: ['rank'],
} as const

export function DevRankView(props: DevRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
