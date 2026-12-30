import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Real estate. Supply a profile with three objects and three stages. */
export type EstateStageFacetProps = CompositionProps

const definition = {
  name: 'EstateStageFacet',
  group: 'app-estate',
  title: 'Stage filter | Real estate',
  preset: ['facet'],
} as const

export function EstateStageFacetView(props: EstateStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
