import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Grants. Supply a profile with three objects and three stages. */
export type GrantStageFacetProps = CompositionProps

const definition = {
  name: 'GrantStageFacet',
  group: 'app-grant',
  title: 'Stage filter | Grants',
  preset: ['facet'],
} as const

export function GrantStageFacetView(props: GrantStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
