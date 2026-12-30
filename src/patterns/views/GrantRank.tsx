import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Grants. Supply a profile with three objects and three stages. */
export type GrantRankProps = CompositionProps

const definition = {
  name: 'GrantRank',
  group: 'app-grant',
  title: 'Ranking | Grants',
  preset: ['rank'],
} as const

export function GrantRankView(props: GrantRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
