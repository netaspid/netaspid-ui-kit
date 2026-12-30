import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Solar power. Supply a profile with three objects and three stages. */
export type SolarJournalProps = CompositionProps

const definition = {
  name: 'SolarJournal',
  group: 'app-solar',
  title: 'Route history | Solar power',
  preset: ['log'],
} as const

export function SolarJournalView(props: SolarJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
