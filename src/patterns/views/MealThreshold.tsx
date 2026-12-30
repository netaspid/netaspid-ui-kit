import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Delivery of food. Supply a profile with three objects and three stages. */
export type MealThresholdProps = CompositionProps

const definition = {
  name: 'MealThreshold',
  group: 'app-meal',
  title: 'Threshold check | Delivery of food',
  preset: ['limit'],
} as const

export function MealThresholdView(props: MealThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
