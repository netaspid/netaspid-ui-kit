import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Advance reports. Supply a profile with three objects and three stages. */
export type ExpenseOwnerProps = CompositionProps

const definition = {
  name: 'ExpenseOwner',
  group: 'app-expense',
  title: 'Assignee selection | Advance reports',
  preset: ['assign'],
} as const

export function ExpenseOwnerView(props: ExpenseOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
