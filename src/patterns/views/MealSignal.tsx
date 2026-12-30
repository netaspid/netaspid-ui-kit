import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Delivery of food. Supply a profile with three objects and three stages. */
export type MealSignalProps = CompositionProps

const definition = {
  name: 'MealSignal',
  group: 'app-meal',
  title: 'Analytics dashboard | Delivery of food',
  preset: ['trend'],
} as const

export function MealSignalView(props: MealSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
