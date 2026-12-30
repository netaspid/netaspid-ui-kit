import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Delivery of food. Supply a profile with three objects and three stages. */
export type MealLookupProps = CompositionProps

const definition = {
  name: 'MealLookup',
  group: 'app-meal',
  title: 'Item lookup | Delivery of food',
  preset: ['finder'],
} as const

export function MealLookupView(props: MealLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
