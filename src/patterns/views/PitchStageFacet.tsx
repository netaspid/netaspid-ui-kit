import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Advertising agency. Supply a profile with three objects and three stages. */
export type PitchStageFacetProps = CompositionProps

const definition = {
  name: 'PitchStageFacet',
  group: 'app-pitch',
  title: 'Stage filter | Advertising agency',
  preset: ['facet'],
} as const

export function PitchStageFacetView(props: PitchStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
