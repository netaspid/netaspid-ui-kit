import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Staff adaptation. Supply a profile with three objects and three stages. */
export type OnboardStageFacetProps = CompositionProps

const definition = {
  name: 'OnboardStageFacet',
  group: 'app-onboard',
  title: 'Stage filter | Staff adaptation',
  preset: ['facet'],
} as const

export function OnboardStageFacetView(props: OnboardStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
