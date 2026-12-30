import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Hotels. Supply a profile with three objects and three stages. */
export type HotelStageFacetProps = CompositionProps

const definition = {
  name: 'HotelStageFacet',
  group: 'app-hotel',
  title: 'Stage filter | Hotels',
  preset: ['facet'],
} as const

export function HotelStageFacetView(props: HotelStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
