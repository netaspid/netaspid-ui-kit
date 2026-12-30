import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Solar power. Supply a profile with three objects and three stages. */
export type SolarStageFacetProps = CompositionProps

const definition = {
  name: 'SolarStageFacet',
  group: 'app-solar',
  title: 'Stage filter | Solar power',
  preset: ['facet'],
} as const

export function SolarStageFacetView(props: SolarStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
