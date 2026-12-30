import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Advance reports. Supply a profile with three objects and three stages. */
export type ExpenseShareProps = CompositionProps

const definition = {
  name: 'ExpenseShare',
  group: 'app-expense',
  title: 'Metric breakdown | Advance reports',
  preset: ['split'],
} as const

export function ExpenseShareView(props: ExpenseShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
