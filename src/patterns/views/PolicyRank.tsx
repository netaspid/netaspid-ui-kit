import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Insurance. Supply a profile with three objects and three stages. */
export type PolicyRankProps = CompositionProps

const definition = {
  name: 'PolicyRank',
  group: 'app-policy',
  title: 'Ranking | Insurance',
  preset: ['rank'],
} as const

export function PolicyRankView(props: PolicyRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
