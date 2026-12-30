import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / The power grid. Supply a profile with three objects and three stages. */
export type GridStageFacetProps = CompositionProps

const definition = {
  name: 'GridStageFacet',
  group: 'app-grid',
  title: 'Stage filter | The power grid',
  preset: ['facet'],
} as const

export function GridStageFacetView(props: GridStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
