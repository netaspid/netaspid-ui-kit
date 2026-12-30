import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Confirmation / Advance reports. Supply a profile with three objects and three stages. */
export type ExpenseConfirmButtonProps = CompositionProps & NavigationProps

const definition = {
  name: 'ExpenseConfirmButton',
  group: 'app-expense',
  title: 'Confirmation | Advance reports',
  preset: ['special3'],
} as const

export function ExpenseConfirmButtonView(props: ExpenseConfirmButtonProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
