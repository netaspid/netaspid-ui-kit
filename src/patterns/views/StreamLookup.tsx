import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Streaming. Supply a profile with three objects and three stages. */
export type StreamLookupProps = CompositionProps

const definition = {
  name: 'StreamLookup',
  group: 'app-stream',
  title: 'Item lookup | Streaming',
  preset: ['finder'],
} as const

export function StreamLookupView(props: StreamLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
