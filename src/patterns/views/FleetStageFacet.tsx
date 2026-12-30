import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Fleet management. Supply a profile with three objects and three stages. */
export type FleetStageFacetProps = CompositionProps

const definition = {
  name: 'FleetStageFacet',
  group: 'app-fleet',
  title: 'Stage filter | Fleet management',
  preset: ['facet'],
} as const

export function FleetStageFacetView(props: FleetStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
