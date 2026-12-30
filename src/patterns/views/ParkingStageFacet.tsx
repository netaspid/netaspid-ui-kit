import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Parking. Supply a profile with three objects and three stages. */
export type ParkingStageFacetProps = CompositionProps

const definition = {
  name: 'ParkingStageFacet',
  group: 'app-parking',
  title: 'Stage filter | Parking',
  preset: ['facet'],
} as const

export function ParkingStageFacetView(props: ParkingStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
