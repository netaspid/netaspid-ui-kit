import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Advance reports. Supply a profile with three objects and three stages. */
export type ExpenseProjectionProps = CompositionProps

const definition = {
  name: 'ExpenseProjection',
  group: 'app-expense',
  title: 'Period forecast | Advance reports',
  preset: ['forecast'],
} as const

export function ExpenseProjectionView(props: ExpenseProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
