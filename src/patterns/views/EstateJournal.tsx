import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Real estate. Supply a profile with three objects and three stages. */
export type EstateJournalProps = CompositionProps

const definition = {
  name: 'EstateJournal',
  group: 'app-estate',
  title: 'Route history | Real estate',
  preset: ['log'],
} as const

export function EstateJournalView(props: EstateJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
