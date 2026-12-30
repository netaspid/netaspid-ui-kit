import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Advance reports. Supply a profile with three objects and three stages. */
export type ExpenseBatchProps = CompositionProps

const definition = {
  name: 'ExpenseBatch',
  group: 'app-expense',
  title: 'Batch operation | Advance reports',
  preset: ['bulk'],
} as const

export function ExpenseBatchView(props: ExpenseBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
