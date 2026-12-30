import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Development of software. Supply a profile with three objects and three stages. */
export type DevJournalProps = CompositionProps

const definition = {
  name: 'DevJournal',
  group: 'app-dev',
  title: 'Route history | Development of software',
  preset: ['log'],
} as const

export function DevJournalView(props: DevJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
