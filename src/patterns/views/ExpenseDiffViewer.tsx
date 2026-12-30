import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Difference / Advance reports. Supply a profile with three objects and three stages. */
export type ExpenseDiffViewerProps = CompositionProps & NavigationProps

const definition = {
  name: 'ExpenseDiffViewer',
  group: 'app-expense',
  title: 'Difference | Advance reports',
  preset: ['special0'],
} as const

export function ExpenseDiffViewerView(props: ExpenseDiffViewerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
