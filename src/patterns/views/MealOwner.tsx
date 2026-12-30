import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Delivery of food. Supply a profile with three objects and three stages. */
export type MealOwnerProps = CompositionProps

const definition = {
  name: 'MealOwner',
  group: 'app-meal',
  title: 'Assignee selection | Delivery of food',
  preset: ['assign'],
} as const

export function MealOwnerView(props: MealOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
