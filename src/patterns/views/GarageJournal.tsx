import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Autoservice. Supply a profile with three objects and three stages. */
export type GarageJournalProps = CompositionProps

const definition = {
  name: 'GarageJournal',
  group: 'app-garage',
  title: 'Route history | Autoservice',
  preset: ['log'],
} as const

export function GarageJournalView(props: GarageJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
