import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Rental of equipment. Supply a profile with three objects and three stages. */
export type RentalJournalProps = CompositionProps

const definition = {
  name: 'RentalJournal',
  group: 'app-rental',
  title: 'Route history | Rental of equipment',
  preset: ['log'],
} as const

export function RentalJournalView(props: RentalJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
