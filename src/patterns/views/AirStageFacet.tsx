import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Air quality. Supply a profile with three objects and three stages. */
export type AirStageFacetProps = CompositionProps

const definition = {
  name: 'AirStageFacet',
  group: 'app-air',
  title: 'Stage filter | Air quality',
  preset: ['facet'],
} as const

export function AirStageFacetView(props: AirStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
