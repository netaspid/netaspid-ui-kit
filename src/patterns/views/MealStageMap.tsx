import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Delivery of food. Supply a profile with three objects and three stages. */
export type MealStageMapProps = CompositionProps

const definition = {
  name: 'MealStageMap',
  group: 'app-meal',
  title: 'Transition matrix | Delivery of food',
  preset: ['matrix'],
} as const

export function MealStageMapView(props: MealStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
