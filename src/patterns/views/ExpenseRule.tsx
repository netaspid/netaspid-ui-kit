import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Advance reports. Supply a profile with three objects and three stages. */
export type ExpenseRuleProps = CompositionProps

const definition = {
  name: 'ExpenseRule',
  group: 'app-expense',
  title: 'Selection rule | Advance reports',
  preset: ['filter'],
} as const

export function ExpenseRuleView(props: ExpenseRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
