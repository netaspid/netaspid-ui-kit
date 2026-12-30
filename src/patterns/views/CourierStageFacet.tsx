import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Courier delivery. Supply a profile with three objects and three stages. */
export type CourierStageFacetProps = CompositionProps

const definition = {
  name: 'CourierStageFacet',
  group: 'app-courier',
  title: 'Stage filter | Courier delivery',
  preset: ['facet'],
} as const

export function CourierStageFacetView(props: CourierStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
