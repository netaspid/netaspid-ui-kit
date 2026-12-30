import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Restaurant. Supply a profile with three objects and three stages. */
export type TableStageFacetProps = CompositionProps

const definition = {
  name: 'TableStageFacet',
  group: 'app-table',
  title: 'Stage filter | Restaurant',
  preset: ['facet'],
} as const

export function TableStageFacetView(props: TableStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
