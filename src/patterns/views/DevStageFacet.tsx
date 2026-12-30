import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Development of software. Supply a profile with three objects and three stages. */
export type DevStageFacetProps = CompositionProps

const definition = {
  name: 'DevStageFacet',
  group: 'app-dev',
  title: 'Stage filter | Development of software',
  preset: ['facet'],
} as const

export function DevStageFacetView(props: DevStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
