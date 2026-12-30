import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Autoservice. Supply a profile with three objects and three stages. */
export type GarageStageFacetProps = CompositionProps

const definition = {
  name: 'GarageStageFacet',
  group: 'app-garage',
  title: 'Stage filter | Autoservice',
  preset: ['facet'],
} as const

export function GarageStageFacetView(props: GarageStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
