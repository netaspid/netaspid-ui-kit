import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Publisher. Supply a profile with three objects and three stages. */
export type AuthorJournalProps = CompositionProps

const definition = {
  name: 'AuthorJournal',
  group: 'app-author',
  title: 'Route history | Publisher',
  preset: ['log'],
} as const

export function AuthorJournalView(props: AuthorJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
