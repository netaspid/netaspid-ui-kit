import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Media planning. Supply a profile with three objects and three stages. */
export type MediaStageFacetProps = CompositionProps

const definition = {
  name: 'MediaStageFacet',
  group: 'app-media',
  title: 'Stage filter | Media planning',
  preset: ['facet'],
} as const

export function MediaStageFacetView(props: MediaStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
