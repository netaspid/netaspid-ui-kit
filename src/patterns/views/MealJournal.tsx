import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Delivery of food. Supply a profile with three objects and three stages. */
export type MealJournalProps = CompositionProps

const definition = {
  name: 'MealJournal',
  group: 'app-meal',
  title: 'Route history | Delivery of food',
  preset: ['log'],
} as const

export function MealJournalView(props: MealJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
