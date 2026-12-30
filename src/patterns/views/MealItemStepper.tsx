import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Number of seats / Delivery of food. Supply a profile with three objects and three stages. */
export type MealItemStepperProps = CompositionProps & NavigationProps

const definition = {
  name: 'MealItemStepper',
  group: 'app-meal',
  title: 'Number of seats | Delivery of food',
  preset: ['special5'],
} as const

export function MealItemStepperView(props: MealItemStepperProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
