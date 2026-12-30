import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Streaming. Supply a profile with three objects and three stages. */
export type StreamIdentityProps = CompositionProps

const definition = {
  name: 'StreamIdentity',
  group: 'app-stream',
  title: 'Item details | Streaming',
  preset: ['identity'],
} as const

export function StreamIdentityView(props: StreamIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
