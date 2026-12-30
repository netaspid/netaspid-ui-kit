import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Parking. Supply a profile with three objects and three stages. */
export type ParkingJournalProps = CompositionProps

const definition = {
  name: 'ParkingJournal',
  group: 'app-parking',
  title: 'Route history | Parking',
  preset: ['log'],
} as const

export function ParkingJournalView(props: ParkingJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
