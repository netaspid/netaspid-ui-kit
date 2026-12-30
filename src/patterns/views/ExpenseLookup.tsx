import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Advance reports. Supply a profile with three objects and three stages. */
export type ExpenseLookupProps = CompositionProps

const definition = {
  name: 'ExpenseLookup',
  group: 'app-expense',
  title: 'Item lookup | Advance reports',
  preset: ['finder'],
} as const

export function ExpenseLookupView(props: ExpenseLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
