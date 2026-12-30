import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Data markup. Supply a profile with three objects and three stages. */
export type DatasetJournalProps = CompositionProps

const definition = {
  name: 'DatasetJournal',
  group: 'app-dataset',
  title: 'Route history | Data markup',
  preset: ['log'],
} as const

export function DatasetJournalView(props: DatasetJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
