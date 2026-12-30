import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / The railway. Supply a profile with three objects and three stages. */
export type RailStageFacetProps = CompositionProps

const definition = {
  name: 'RailStageFacet',
  group: 'app-rail',
  title: 'Stage filter | The railway',
  preset: ['facet'],
} as const

export function RailStageFacetView(props: RailStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
