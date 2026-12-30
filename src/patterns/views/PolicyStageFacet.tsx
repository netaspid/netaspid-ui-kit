import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Insurance. Supply a profile with three objects and three stages. */
export type PolicyStageFacetProps = CompositionProps

const definition = {
  name: 'PolicyStageFacet',
  group: 'app-policy',
  title: 'Stage filter | Insurance',
  preset: ['facet'],
} as const

export function PolicyStageFacetView(props: PolicyStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
