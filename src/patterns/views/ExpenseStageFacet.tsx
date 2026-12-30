import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Advance reports. Supply a profile with three objects and three stages. */
export type ExpenseStageFacetProps = CompositionProps

const definition = {
  name: 'ExpenseStageFacet',
  group: 'app-expense',
  title: 'Stage filter | Advance reports',
  preset: ['facet'],
} as const

export function ExpenseStageFacetView(props: ExpenseStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
