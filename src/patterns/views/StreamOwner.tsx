import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Streaming. Supply a profile with three objects and three stages. */
export type StreamOwnerProps = CompositionProps

const definition = {
  name: 'StreamOwner',
  group: 'app-stream',
  title: 'Assignee selection | Streaming',
  preset: ['assign'],
} as const

export function StreamOwnerView(props: StreamOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
