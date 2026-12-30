import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Reverse logistics. Supply a profile with three objects and three stages. */
export type ReturnsJournalProps = CompositionProps

const definition = {
  name: 'ReturnsJournal',
  group: 'app-returns',
  title: 'Route history | Reverse logistics',
  preset: ['log'],
} as const

export function ReturnsJournalView(props: ReturnsJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
