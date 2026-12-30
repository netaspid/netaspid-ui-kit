import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Telecom. Supply a profile with three objects and three stages. */
export type TowerStageFacetProps = CompositionProps

const definition = {
  name: 'TowerStageFacet',
  group: 'app-tower',
  title: 'Stage filter | Telecom',
  preset: ['facet'],
} as const

export function TowerStageFacetView(props: TowerStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
