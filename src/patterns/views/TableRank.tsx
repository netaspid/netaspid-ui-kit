import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Restaurant. Supply a profile with three objects and three stages. */
export type TableRankProps = CompositionProps

const definition = {
  name: 'TableRank',
  group: 'app-table',
  title: 'Ranking | Restaurant',
  preset: ['rank'],
} as const

export function TableRankView(props: TableRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
