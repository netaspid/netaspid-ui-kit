import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Designing. Supply a profile with three objects and three stages. */
export type DesignRankProps = CompositionProps

const definition = {
  name: 'DesignRank',
  group: 'app-design',
  title: 'Ranking | Designing',
  preset: ['rank'],
} as const

export function DesignRankView(props: DesignRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
