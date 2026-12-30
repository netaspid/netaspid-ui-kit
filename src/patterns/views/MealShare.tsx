import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Delivery of food. Supply a profile with three objects and three stages. */
export type MealShareProps = CompositionProps

const definition = {
  name: 'MealShare',
  group: 'app-meal',
  title: 'Metric breakdown | Delivery of food',
  preset: ['split'],
} as const

export function MealShareView(props: MealShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
