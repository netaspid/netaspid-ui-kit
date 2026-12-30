import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Procurement. Supply a profile with three objects and three stages. */
export type SupplyStageFacetProps = CompositionProps

const definition = {
  name: 'SupplyStageFacet',
  group: 'app-supply',
  title: 'Stage filter | Procurement',
  preset: ['facet'],
} as const

export function SupplyStageFacetView(props: SupplyStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
