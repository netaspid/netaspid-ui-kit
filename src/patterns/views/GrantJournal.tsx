import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Grants. Supply a profile with three objects and three stages. */
export type GrantJournalProps = CompositionProps

const definition = {
  name: 'GrantJournal',
  group: 'app-grant',
  title: 'Route history | Grants',
  preset: ['log'],
} as const

export function GrantJournalView(props: GrantJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
