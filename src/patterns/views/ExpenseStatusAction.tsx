import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Advance reports. Supply a profile with three objects and three stages. */
export type ExpenseStatusActionProps = CompositionProps

const definition = {
  name: 'ExpenseStatusAction',
  group: 'app-expense',
  title: 'Status action | Advance reports',
  preset: ['action'],
} as const

export function ExpenseStatusActionView(props: ExpenseStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
