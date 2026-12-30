import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Delivery of food. Supply a profile with three objects and three stages. */
export type MealValueFieldProps = CompositionProps

const definition = {
  name: 'MealValueField',
  group: 'app-meal',
  title: 'Baseline deviation | Delivery of food',
  preset: ['unit'],
} as const

export function MealValueFieldView(props: MealValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
