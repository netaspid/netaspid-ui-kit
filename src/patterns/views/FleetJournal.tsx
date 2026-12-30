import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Fleet management. Supply a profile with three objects and three stages. */
export type FleetJournalProps = CompositionProps

const definition = {
  name: 'FleetJournal',
  group: 'app-fleet',
  title: 'Route history | Fleet management',
  preset: ['log'],
} as const

export function FleetJournalView(props: FleetJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
