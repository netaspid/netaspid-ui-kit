import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Streaming. Supply a profile with three objects and three stages. */
export type StreamShareProps = CompositionProps

const definition = {
  name: 'StreamShare',
  group: 'app-stream',
  title: 'Metric breakdown | Streaming',
  preset: ['split'],
} as const

export function StreamShareView(props: StreamShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
