import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Delivery of food. Supply a profile with three objects and three stages. */
export type MealSelectionTotalProps = CompositionProps

const definition = {
  name: 'MealSelectionTotal',
  group: 'app-meal',
  title: 'Selection total | Delivery of food',
  preset: ['sum'],
} as const

export function MealSelectionTotalView(props: MealSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
