import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Streaming. Supply a profile with three objects and three stages. */
export type StreamStatusActionProps = CompositionProps

const definition = {
  name: 'StreamStatusAction',
  group: 'app-stream',
  title: 'Status action | Streaming',
  preset: ['action'],
} as const

export function StreamStatusActionView(props: StreamStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
