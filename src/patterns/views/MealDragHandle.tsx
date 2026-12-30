import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stops / Delivery of food. Supply a profile with three objects and three stages. */
export type MealDragHandleProps = CompositionProps & NavigationProps

const definition = {
  name: 'MealDragHandle',
  group: 'app-meal',
  title: 'Stops | Delivery of food',
  preset: ['special4'],
} as const

export function MealDragHandleView(props: MealDragHandleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
