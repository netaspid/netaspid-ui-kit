import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Support. Supply a profile with three objects and three stages. */
export type SupportRankProps = CompositionProps

const definition = {
  name: 'SupportRank',
  group: 'app-support',
  title: 'Ranking | Support',
  preset: ['rank'],
} as const

export function SupportRankView(props: SupportRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
