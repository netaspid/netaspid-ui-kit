import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Delivery of food. Supply a profile with three objects and three stages. */
export type MealProjectionProps = CompositionProps

const definition = {
  name: 'MealProjection',
  group: 'app-meal',
  title: 'Period forecast | Delivery of food',
  preset: ['forecast'],
} as const

export function MealProjectionView(props: MealProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
