import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Data markup. Supply a profile with three objects and three stages. */
export type DatasetRankProps = CompositionProps

const definition = {
  name: 'DatasetRank',
  group: 'app-dataset',
  title: 'Ranking | Data markup',
  preset: ['rank'],
} as const

export function DatasetRankView(props: DatasetRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
