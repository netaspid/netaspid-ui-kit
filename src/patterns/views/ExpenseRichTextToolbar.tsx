import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Note / Advance reports. Supply a profile with three objects and three stages. */
export type ExpenseRichTextToolbarProps = CompositionProps & NavigationProps

const definition = {
  name: 'ExpenseRichTextToolbar',
  group: 'app-expense',
  title: 'Note | Advance reports',
  preset: ['special4'],
} as const

export function ExpenseRichTextToolbarView(props: ExpenseRichTextToolbarProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
