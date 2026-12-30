import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Salons and services. Supply a profile with three objects and three stages. */
export type SalonJournalProps = CompositionProps

const definition = {
  name: 'SalonJournal',
  group: 'app-salon',
  title: 'Route history | Salons and services',
  preset: ['log'],
} as const

export function SalonJournalView(props: SalonJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
