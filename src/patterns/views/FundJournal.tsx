import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Charity. Supply a profile with three objects and three stages. */
export type FundJournalProps = CompositionProps

const definition = {
  name: 'FundJournal',
  group: 'app-fund',
  title: 'Route history | Charity',
  preset: ['log'],
} as const

export function FundJournalView(props: FundJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
