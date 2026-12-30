import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Designing. Supply a profile with three objects and three stages. */
export type DesignJournalProps = CompositionProps

const definition = {
  name: 'DesignJournal',
  group: 'app-design',
  title: 'Route history | Designing',
  preset: ['log'],
} as const

export function DesignJournalView(props: DesignJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
