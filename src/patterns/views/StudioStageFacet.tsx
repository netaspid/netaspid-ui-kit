import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Photo studios. Supply a profile with three objects and three stages. */
export type StudioStageFacetProps = CompositionProps

const definition = {
  name: 'StudioStageFacet',
  group: 'app-studio',
  title: 'Stage filter | Photo studios',
  preset: ['facet'],
} as const

export function StudioStageFacetView(props: StudioStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
