import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Museum funds. Supply a profile with three objects and three stages. */
export type MuseumStageFacetProps = CompositionProps

const definition = {
  name: 'MuseumStageFacet',
  group: 'app-museum',
  title: 'Stage filter | Museum funds',
  preset: ['facet'],
} as const

export function MuseumStageFacetView(props: MuseumStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
