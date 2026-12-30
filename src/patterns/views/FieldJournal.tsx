import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / On-site service. Supply a profile with three objects and three stages. */
export type FieldJournalProps = CompositionProps

const definition = {
  name: 'FieldJournal',
  group: 'app-field',
  title: 'Route history | On-site service',
  preset: ['log'],
} as const

export function FieldJournalView(props: FieldJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
