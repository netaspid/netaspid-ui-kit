import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Maritime logistics. Supply a profile with three objects and three stages. */
export type PortJournalProps = CompositionProps

const definition = {
  name: 'PortJournal',
  group: 'app-port',
  title: 'Route history | Maritime logistics',
  preset: ['log'],
} as const

export function PortJournalView(props: PortJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
