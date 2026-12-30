import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Streaming. Supply a profile with three objects and three stages. */
export type StreamSignalProps = CompositionProps

const definition = {
  name: 'StreamSignal',
  group: 'app-stream',
  title: 'Analytics dashboard | Streaming',
  preset: ['trend'],
} as const

export function StreamSignalView(props: StreamSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
