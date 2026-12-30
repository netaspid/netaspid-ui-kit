import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Streaming. Supply a profile with three objects and three stages. */
export type StreamThresholdProps = CompositionProps

const definition = {
  name: 'StreamThreshold',
  group: 'app-stream',
  title: 'Threshold check | Streaming',
  preset: ['limit'],
} as const

export function StreamThresholdView(props: StreamThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
