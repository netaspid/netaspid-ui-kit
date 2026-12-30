import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Delivery of food. Supply a profile with three objects and three stages. */
export type MealStatusActionProps = CompositionProps

const definition = {
  name: 'MealStatusAction',
  group: 'app-meal',
  title: 'Status action | Delivery of food',
  preset: ['action'],
} as const

export function MealStatusActionView(props: MealStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
