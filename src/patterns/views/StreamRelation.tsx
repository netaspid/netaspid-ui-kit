import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Streaming. Supply a profile with three objects and three stages. */
export type StreamRelationProps = CompositionProps

const definition = {
  name: 'StreamRelation',
  group: 'app-stream',
  title: 'Related item | Streaming',
  preset: ['relation'],
} as const

export function StreamRelationView(props: StreamRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
