import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Transportation. Supply a profile with three objects and three stages. */
export type CargoStageFacetProps = CompositionProps

const definition = {
  name: 'CargoStageFacet',
  group: 'app-cargo',
  title: 'Stage filter | Transportation',
  preset: ['facet'],
} as const

export function CargoStageFacetView(props: CargoStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
