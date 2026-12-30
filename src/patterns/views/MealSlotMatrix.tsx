import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Placement / Delivery of food. Supply a profile with three objects and three stages. */
export type MealSlotMatrixProps = CompositionProps & NavigationProps

const definition = {
  name: 'MealSlotMatrix',
  group: 'app-meal',
  title: 'Placement | Delivery of food',
  preset: ['special2'],
} as const

export function MealSlotMatrixView(props: MealSlotMatrixProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
