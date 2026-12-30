import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Designing. Supply a profile with three objects and three stages. */
export type DesignStageFacetProps = CompositionProps

const definition = {
  name: 'DesignStageFacet',
  group: 'app-design',
  title: 'Stage filter | Designing',
  preset: ['facet'],
} as const

export function DesignStageFacetView(props: DesignStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
