import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Advance reports. Supply a profile with three objects and three stages. */
export type ExpenseTransferProps = CompositionProps

const definition = {
  name: 'ExpenseTransfer',
  group: 'app-expense',
  title: 'Ownership transfer | Advance reports',
  preset: ['handoff'],
} as const

export function ExpenseTransferView(props: ExpenseTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
