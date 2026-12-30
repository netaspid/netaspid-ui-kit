import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Relocations. Supply a profile with three objects and three stages. */
export type MoveRankProps = CompositionProps

const definition = {
  name: 'MoveRank',
  group: 'app-move',
  title: 'Ranking | Relocations',
  preset: ['rank'],
} as const

export function MoveRankView(props: MoveRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
