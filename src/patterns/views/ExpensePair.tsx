import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Advance reports. Supply a profile with three objects and three stages. */
export type ExpensePairProps = CompositionProps

const definition = {
  name: 'ExpensePair',
  group: 'app-expense',
  title: 'Record comparison | Advance reports',
  preset: ['compare'],
} as const

export function ExpensePairView(props: ExpensePairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
