import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Map / Delivery of food. Supply a profile with three objects and three stages. */
export type MealRouteTraceProps = CompositionProps & NavigationProps

const definition = {
  name: 'MealRouteTrace',
  group: 'app-meal',
  title: 'Map | Delivery of food',
  preset: ['special0'],
} as const

export function MealRouteTraceView(props: MealRouteTraceProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
