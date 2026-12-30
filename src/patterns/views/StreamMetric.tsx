import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Streaming. Supply a profile with three objects and three stages. */
export type StreamMetricProps = CompositionProps

const definition = {
  name: 'StreamMetric',
  group: 'app-stream',
  title: 'Period indicator | Streaming',
  preset: ['metric'],
} as const

export function StreamMetricView(props: StreamMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
