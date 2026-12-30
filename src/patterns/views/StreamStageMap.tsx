import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Streaming. Supply a profile with three objects and three stages. */
export type StreamStageMapProps = CompositionProps

const definition = {
  name: 'StreamStageMap',
  group: 'app-stream',
  title: 'Transition matrix | Streaming',
  preset: ['matrix'],
} as const

export function StreamStageMapView(props: StreamStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
