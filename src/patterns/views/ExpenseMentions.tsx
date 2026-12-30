import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Editing / Advance reports. Supply a profile with three objects and three stages. */
export type ExpenseMentionsProps = CompositionProps & NavigationProps

const definition = {
  name: 'ExpenseMentions',
  group: 'app-expense',
  title: 'Editing | Advance reports',
  preset: ['special2'],
} as const

export function ExpenseMentionsView(props: ExpenseMentionsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
