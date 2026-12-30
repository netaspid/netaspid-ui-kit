import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Library. Supply a profile with three objects and three stages. */
export type LibraryJournalProps = CompositionProps

const definition = {
  name: 'LibraryJournal',
  group: 'app-library',
  title: 'Route history | Library',
  preset: ['log'],
} as const

export function LibraryJournalView(props: LibraryJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
