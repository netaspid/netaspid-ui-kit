import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Streaming. Supply a profile with three objects and three stages. */
export type StreamPairProps = CompositionProps

const definition = {
  name: 'StreamPair',
  group: 'app-stream',
  title: 'Record comparison | Streaming',
  preset: ['compare'],
} as const

export function StreamPairView(props: StreamPairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
