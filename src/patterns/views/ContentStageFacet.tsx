import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Editorial. Supply a profile with three objects and three stages. */
export type ContentStageFacetProps = CompositionProps

const definition = {
  name: 'ContentStageFacet',
  group: 'app-content',
  title: 'Stage filter | Editorial',
  preset: ['facet'],
} as const

export function ContentStageFacetView(props: ContentStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
