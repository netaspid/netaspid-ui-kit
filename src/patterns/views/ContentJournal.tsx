import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Editorial. Supply a profile with three objects and three stages. */
export type ContentJournalProps = CompositionProps

const definition = {
  name: 'ContentJournal',
  group: 'app-content',
  title: 'Route history | Editorial',
  preset: ['log'],
} as const

export function ContentJournalView(props: ContentJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
