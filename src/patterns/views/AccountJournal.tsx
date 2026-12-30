import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Banking. Supply a profile with three objects and three stages. */
export type AccountJournalProps = CompositionProps

const definition = {
  name: 'AccountJournal',
  group: 'app-account',
  title: 'Route history | Banking',
  preset: ['log'],
} as const

export function AccountJournalView(props: AccountJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
