import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Data markup. Supply a profile with three objects and three stages. */
export type DatasetStageFacetProps = CompositionProps

const definition = {
  name: 'DatasetStageFacet',
  group: 'app-dataset',
  title: 'Stage filter | Data markup',
  preset: ['facet'],
} as const

export function DatasetStageFacetView(props: DatasetStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
