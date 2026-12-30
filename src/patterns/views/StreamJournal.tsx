import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Streaming. Supply a profile with three objects and three stages. */
export type StreamJournalProps = CompositionProps

const definition = {
  name: 'StreamJournal',
  group: 'app-stream',
  title: 'Route history | Streaming',
  preset: ['log'],
} as const

export function StreamJournalView(props: StreamJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
