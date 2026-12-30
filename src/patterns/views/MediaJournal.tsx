import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Media planning. Supply a profile with three objects and three stages. */
export type MediaJournalProps = CompositionProps

const definition = {
  name: 'MediaJournal',
  group: 'app-media',
  title: 'Route history | Media planning',
  preset: ['log'],
} as const

export function MediaJournalView(props: MediaJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
