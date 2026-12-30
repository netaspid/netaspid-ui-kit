import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Salons and services. Supply a profile with three objects and three stages. */
export type SalonStageFacetProps = CompositionProps

const definition = {
  name: 'SalonStageFacet',
  group: 'app-salon',
  title: 'Stage filter | Salons and services',
  preset: ['facet'],
} as const

export function SalonStageFacetView(props: SalonStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
