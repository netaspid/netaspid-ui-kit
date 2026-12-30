import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Insurance. Supply a profile with three objects and three stages. */
export type PolicyJournalProps = CompositionProps

const definition = {
  name: 'PolicyJournal',
  group: 'app-policy',
  title: 'Route history | Insurance',
  preset: ['log'],
} as const

export function PolicyJournalView(props: PolicyJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
