import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Warehouse and equipment. Supply a profile with three objects and three stages. */
export type FulfillJournalProps = CompositionProps

const definition = {
  name: 'FulfillJournal',
  group: 'app-fulfill',
  title: 'Route history | Warehouse and equipment',
  preset: ['log'],
} as const

export function FulfillJournalView(props: FulfillJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
