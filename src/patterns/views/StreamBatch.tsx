import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Streaming. Supply a profile with three objects and three stages. */
export type StreamBatchProps = CompositionProps

const definition = {
  name: 'StreamBatch',
  group: 'app-stream',
  title: 'Batch operation | Streaming',
  preset: ['bulk'],
} as const

export function StreamBatchView(props: StreamBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
