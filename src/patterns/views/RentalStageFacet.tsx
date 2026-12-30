import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Rental of equipment. Supply a profile with three objects and three stages. */
export type RentalStageFacetProps = CompositionProps

const definition = {
  name: 'RentalStageFacet',
  group: 'app-rental',
  title: 'Stage filter | Rental of equipment',
  preset: ['facet'],
} as const

export function RentalStageFacetView(props: RentalStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
