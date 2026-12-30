import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Delivery of food. Supply a profile with three objects and three stages. */
export type MealBatchProps = CompositionProps

const definition = {
  name: 'MealBatch',
  group: 'app-meal',
  title: 'Batch operation | Delivery of food',
  preset: ['bulk'],
} as const

export function MealBatchView(props: MealBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
