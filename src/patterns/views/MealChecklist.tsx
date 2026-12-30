import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Delivery of food. Supply a profile with three objects and three stages. */
export type MealChecklistProps = CompositionProps

const definition = {
  name: 'MealChecklist',
  group: 'app-meal',
  title: 'Completeness check | Delivery of food',
  preset: ['quality'],
} as const

export function MealChecklistView(props: MealChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
