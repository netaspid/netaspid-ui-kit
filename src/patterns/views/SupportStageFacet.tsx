import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Support. Supply a profile with three objects and three stages. */
export type SupportStageFacetProps = CompositionProps

const definition = {
  name: 'SupportStageFacet',
  group: 'app-support',
  title: 'Stage filter | Support',
  preset: ['facet'],
} as const

export function SupportStageFacetView(props: SupportStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
