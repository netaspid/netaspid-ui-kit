import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Repair of machinery. Supply a profile with three objects and three stages. */
export type RepairJournalProps = CompositionProps

const definition = {
  name: 'RepairJournal',
  group: 'app-repair',
  title: 'Route history | Repair of machinery',
  preset: ['log'],
} as const

export function RepairJournalView(props: RepairJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
