import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Review / Advance reports. Supply a profile with three objects and three stages. */
export type ExpenseTriStateCheckboxProps = CompositionProps & NavigationProps

const definition = {
  name: 'ExpenseTriStateCheckbox',
  group: 'app-expense',
  title: 'Review | Advance reports',
  preset: ['special1'],
} as const

export function ExpenseTriStateCheckboxView(props: ExpenseTriStateCheckboxProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
