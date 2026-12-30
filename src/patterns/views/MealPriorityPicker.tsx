import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Urgentness / Delivery of food. Supply a profile with three objects and three stages. */
export type MealPriorityPickerProps = CompositionProps & NavigationProps

const definition = {
  name: 'MealPriorityPicker',
  group: 'app-meal',
  title: 'Urgentness | Delivery of food',
  preset: ['special3'],
} as const

export function MealPriorityPickerView(props: MealPriorityPickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
