import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Air quality. Supply a profile with three objects and three stages. */
export type AirJournalProps = CompositionProps

const definition = {
  name: 'AirJournal',
  group: 'app-air',
  title: 'Route history | Air quality',
  preset: ['log'],
} as const

export function AirJournalView(props: AirJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
