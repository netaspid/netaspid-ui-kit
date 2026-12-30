import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Advance reports. Supply a profile with three objects and three stages. */
export type ExpenseIdentityProps = CompositionProps

const definition = {
  name: 'ExpenseIdentity',
  group: 'app-expense',
  title: 'Item details | Advance reports',
  preset: ['identity'],
} as const

export function ExpenseIdentityView(props: ExpenseIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
