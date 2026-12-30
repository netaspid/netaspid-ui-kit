import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / On-site service. Supply a profile with three objects and three stages. */
export type FieldStageFacetProps = CompositionProps

const definition = {
  name: 'FieldStageFacet',
  group: 'app-field',
  title: 'Stage filter | On-site service',
  preset: ['facet'],
} as const

export function FieldStageFacetView(props: FieldStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
