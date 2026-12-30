import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Streaming. Supply a profile with three objects and three stages. */
export type StreamProjectionProps = CompositionProps

const definition = {
  name: 'StreamProjection',
  group: 'app-stream',
  title: 'Period forecast | Streaming',
  preset: ['forecast'],
} as const

export function StreamProjectionView(props: StreamProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
