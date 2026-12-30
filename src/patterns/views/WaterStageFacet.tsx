import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Water supply. Supply a profile with three objects and three stages. */
export type WaterStageFacetProps = CompositionProps

const definition = {
  name: 'WaterStageFacet',
  group: 'app-water',
  title: 'Stage filter | Water supply',
  preset: ['facet'],
} as const

export function WaterStageFacetView(props: WaterStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
