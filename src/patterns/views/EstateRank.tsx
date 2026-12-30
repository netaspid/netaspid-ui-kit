import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Real estate. Supply a profile with three objects and three stages. */
export type EstateRankProps = CompositionProps

const definition = {
  name: 'EstateRank',
  group: 'app-estate',
  title: 'Ranking | Real estate',
  preset: ['rank'],
} as const

export function EstateRankView(props: EstateRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
