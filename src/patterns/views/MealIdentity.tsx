import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Delivery of food. Supply a profile with three objects and three stages. */
export type MealIdentityProps = CompositionProps

const definition = {
  name: 'MealIdentity',
  group: 'app-meal',
  title: 'Item details | Delivery of food',
  preset: ['identity'],
} as const

export function MealIdentityView(props: MealIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
