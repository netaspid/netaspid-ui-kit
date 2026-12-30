import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Delivery of food. Supply a profile with three objects and three stages. */
export type MealRankProps = CompositionProps

const definition = {
  name: 'MealRank',
  group: 'app-meal',
  title: 'Ranking | Delivery of food',
  preset: ['rank'],
} as const

export function MealRankView(props: MealRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
