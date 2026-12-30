import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Delivery of food. Supply a profile with three objects and three stages. */
export type MealPairProps = CompositionProps

const definition = {
  name: 'MealPair',
  group: 'app-meal',
  title: 'Record comparison | Delivery of food',
  preset: ['compare'],
} as const

export function MealPairView(props: MealPairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
