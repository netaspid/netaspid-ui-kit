import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Delivery of food. Supply a profile with three objects and three stages. */
export type MealChangesProps = CompositionProps

const definition = {
  name: 'MealChanges',
  group: 'app-meal',
  title: 'Change preview | Delivery of food',
  preset: ['audit'],
} as const

export function MealChangesView(props: MealChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
