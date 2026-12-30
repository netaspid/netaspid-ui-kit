import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Team resources. Supply a profile with three objects and three stages. */
export type SprintStageFacetProps = CompositionProps

const definition = {
  name: 'SprintStageFacet',
  group: 'app-sprint',
  title: 'Stage filter | Team resources',
  preset: ['facet'],
} as const

export function SprintStageFacetView(props: SprintStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
