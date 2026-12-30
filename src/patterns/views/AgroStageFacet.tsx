import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Greenhouses. Supply a profile with three objects and three stages. */
export type AgroStageFacetProps = CompositionProps

const definition = {
  name: 'AgroStageFacet',
  group: 'app-agro',
  title: 'Stage filter | Greenhouses',
  preset: ['facet'],
} as const

export function AgroStageFacetView(props: AgroStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
