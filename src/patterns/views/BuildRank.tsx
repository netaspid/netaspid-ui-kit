import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Assembling systems. Supply a profile with three objects and three stages. */
export type BuildRankProps = CompositionProps

const definition = {
  name: 'BuildRank',
  group: 'app-build',
  title: 'Ranking | Assembling systems',
  preset: ['rank'],
} as const

export function BuildRankView(props: BuildRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
