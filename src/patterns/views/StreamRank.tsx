import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Streaming. Supply a profile with three objects and three stages. */
export type StreamRankProps = CompositionProps

const definition = {
  name: 'StreamRank',
  group: 'app-stream',
  title: 'Ranking | Streaming',
  preset: ['rank'],
} as const

export function StreamRankView(props: StreamRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
