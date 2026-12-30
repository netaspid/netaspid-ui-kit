import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Production. Supply a profile with three objects and three stages. */
export type WorkshopStageFacetProps = CompositionProps

const definition = {
  name: 'WorkshopStageFacet',
  group: 'app-workshop',
  title: 'Stage filter | Production',
  preset: ['facet'],
} as const

export function WorkshopStageFacetView(props: WorkshopStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
