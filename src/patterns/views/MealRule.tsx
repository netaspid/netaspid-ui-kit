import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Delivery of food. Supply a profile with three objects and three stages. */
export type MealRuleProps = CompositionProps

const definition = {
  name: 'MealRule',
  group: 'app-meal',
  title: 'Selection rule | Delivery of food',
  preset: ['filter'],
} as const

export function MealRuleView(props: MealRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
