import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / The power grid. Supply a profile with three objects and three stages. */
export type GridRankProps = CompositionProps

const definition = {
  name: 'GridRank',
  group: 'app-grid',
  title: 'Ranking | The power grid',
  preset: ['rank'],
} as const

export function GridRankView(props: GridRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
