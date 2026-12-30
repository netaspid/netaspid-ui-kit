import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Advance reports. Supply a profile with three objects and three stages. */
export type ExpenseChecklistProps = CompositionProps

const definition = {
  name: 'ExpenseChecklist',
  group: 'app-expense',
  title: 'Completeness check | Advance reports',
  preset: ['quality'],
} as const

export function ExpenseChecklistView(props: ExpenseChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
