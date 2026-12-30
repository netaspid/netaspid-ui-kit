import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Advance reports. Supply a profile with three objects and three stages. */
export type ExpenseValueFieldProps = CompositionProps

const definition = {
  name: 'ExpenseValueField',
  group: 'app-expense',
  title: 'Baseline deviation | Advance reports',
  preset: ['unit'],
} as const

export function ExpenseValueFieldView(props: ExpenseValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
