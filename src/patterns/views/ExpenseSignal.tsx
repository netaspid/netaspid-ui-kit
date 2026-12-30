import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Advance reports. Supply a profile with three objects and three stages. */
export type ExpenseSignalProps = CompositionProps

const definition = {
  name: 'ExpenseSignal',
  group: 'app-expense',
  title: 'Analytics dashboard | Advance reports',
  preset: ['trend'],
} as const

export function ExpenseSignalView(props: ExpenseSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
