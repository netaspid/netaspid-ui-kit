import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Assembling systems. Supply a profile with three objects and three stages. */
export type BuildStageFacetProps = CompositionProps

const definition = {
  name: 'BuildStageFacet',
  group: 'app-build',
  title: 'Stage filter | Assembling systems',
  preset: ['facet'],
} as const

export function BuildStageFacetView(props: BuildStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
