import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Advance reports. Supply a profile with three objects and three stages. */
export type ExpenseChangesProps = CompositionProps

const definition = {
  name: 'ExpenseChanges',
  group: 'app-expense',
  title: 'Change preview | Advance reports',
  preset: ['audit'],
} as const

export function ExpenseChangesView(props: ExpenseChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
