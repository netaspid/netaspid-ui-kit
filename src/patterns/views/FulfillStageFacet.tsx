import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Warehouse and equipment. Supply a profile with three objects and three stages. */
export type FulfillStageFacetProps = CompositionProps

const definition = {
  name: 'FulfillStageFacet',
  group: 'app-fulfill',
  title: 'Stage filter | Warehouse and equipment',
  preset: ['facet'],
} as const

export function FulfillStageFacetView(props: FulfillStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
