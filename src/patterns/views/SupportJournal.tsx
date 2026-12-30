import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Support. Supply a profile with three objects and three stages. */
export type SupportJournalProps = CompositionProps

const definition = {
  name: 'SupportJournal',
  group: 'app-support',
  title: 'Route history | Support',
  preset: ['log'],
} as const

export function SupportJournalView(props: SupportJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
