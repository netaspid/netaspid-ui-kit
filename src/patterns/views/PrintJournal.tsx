import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Printing. Supply a profile with three objects and three stages. */
export type PrintJournalProps = CompositionProps

const definition = {
  name: 'PrintJournal',
  group: 'app-print',
  title: 'Route history | Printing',
  preset: ['log'],
} as const

export function PrintJournalView(props: PrintJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
