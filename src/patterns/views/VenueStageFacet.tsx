import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Tickets and events. Supply a profile with three objects and three stages. */
export type VenueStageFacetProps = CompositionProps

const definition = {
  name: 'VenueStageFacet',
  group: 'app-venue',
  title: 'Stage filter | Tickets and events',
  preset: ['facet'],
} as const

export function VenueStageFacetView(props: VenueStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
