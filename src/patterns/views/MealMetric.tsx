import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Delivery of food. Supply a profile with three objects and three stages. */
export type MealMetricProps = CompositionProps

const definition = {
  name: 'MealMetric',
  group: 'app-meal',
  title: 'Period indicator | Delivery of food',
  preset: ['metric'],
} as const

export function MealMetricView(props: MealMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
