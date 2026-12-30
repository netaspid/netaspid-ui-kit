import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Online learning. Supply a profile with three objects and three stages. */
export type CourseStageFacetProps = CompositionProps

const definition = {
  name: 'CourseStageFacet',
  group: 'app-course',
  title: 'Stage filter | Online learning',
  preset: ['facet'],
} as const

export function CourseStageFacetView(props: CourseStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
