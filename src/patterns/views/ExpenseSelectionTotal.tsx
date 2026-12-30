import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Advance reports. Supply a profile with three objects and three stages. */
export type ExpenseSelectionTotalProps = CompositionProps

const definition = {
  name: 'ExpenseSelectionTotal',
  group: 'app-expense',
  title: 'Selection total | Advance reports',
  preset: ['sum'],
} as const

export function ExpenseSelectionTotalView(props: ExpenseSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
