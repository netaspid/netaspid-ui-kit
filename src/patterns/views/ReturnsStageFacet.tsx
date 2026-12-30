import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Reverse logistics. Supply a profile with three objects and three stages. */
export type ReturnsStageFacetProps = CompositionProps

const definition = {
  name: 'ReturnsStageFacet',
  group: 'app-returns',
  title: 'Stage filter | Reverse logistics',
  preset: ['facet'],
} as const

export function ReturnsStageFacetView(props: ReturnsStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
