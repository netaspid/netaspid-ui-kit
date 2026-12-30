import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Relocations. Supply a profile with three objects and three stages. */
export type MoveStageFacetProps = CompositionProps

const definition = {
  name: 'MoveStageFacet',
  group: 'app-move',
  title: 'Stage filter | Relocations',
  preset: ['facet'],
} as const

export function MoveStageFacetView(props: MoveStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
