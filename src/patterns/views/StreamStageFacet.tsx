import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Streaming. Supply a profile with three objects and three stages. */
export type StreamStageFacetProps = CompositionProps

const definition = {
  name: 'StreamStageFacet',
  group: 'app-stream',
  title: 'Stage filter | Streaming',
  preset: ['facet'],
} as const

export function StreamStageFacetView(props: StreamStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
