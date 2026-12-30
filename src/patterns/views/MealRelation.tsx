import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Delivery of food. Supply a profile with three objects and three stages. */
export type MealRelationProps = CompositionProps

const definition = {
  name: 'MealRelation',
  group: 'app-meal',
  title: 'Related item | Delivery of food',
  preset: ['relation'],
} as const

export function MealRelationView(props: MealRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
