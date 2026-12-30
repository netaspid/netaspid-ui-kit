import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Pathway / Delivery of food. Supply a profile with three objects and three stages. */
export type MealRouteStopsProps = CompositionProps & NavigationProps

const definition = {
  name: 'MealRouteStops',
  group: 'app-meal',
  title: 'Pathway | Delivery of food',
  preset: ['special1'],
} as const

export function MealRouteStopsView(props: MealRouteStopsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
