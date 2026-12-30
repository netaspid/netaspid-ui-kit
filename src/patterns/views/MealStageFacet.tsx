import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Delivery of food. Supply a profile with three objects and three stages. */
export type MealStageFacetProps = CompositionProps

const definition = {
  name: 'MealStageFacet',
  group: 'app-meal',
  title: 'Stage filter | Delivery of food',
  preset: ['facet'],
} as const

export function MealStageFacetView(props: MealStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
