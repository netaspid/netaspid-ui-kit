import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Sports clubs. Supply a profile with three objects and three stages. */
export type SportStageFacetProps = CompositionProps

const definition = {
  name: 'SportStageFacet',
  group: 'app-sport',
  title: 'Stage filter | Sports clubs',
  preset: ['facet'],
} as const

export function SportStageFacetView(props: SportStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
