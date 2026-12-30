import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Courier delivery. Supply a profile with three objects and three stages. */
export type CourierJournalProps = CompositionProps

const definition = {
  name: 'CourierJournal',
  group: 'app-courier',
  title: 'Route history | Courier delivery',
  preset: ['log'],
} as const

export function CourierJournalView(props: CourierJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
