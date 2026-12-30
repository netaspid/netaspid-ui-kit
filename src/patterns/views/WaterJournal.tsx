import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Water supply. Supply a profile with three objects and three stages. */
export type WaterJournalProps = CompositionProps

const definition = {
  name: 'WaterJournal',
  group: 'app-water',
  title: 'Route history | Water supply',
  preset: ['log'],
} as const

export function WaterJournalView(props: WaterJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
