import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Subscriptions and licences. Supply a profile with three objects and three stages. */
export type LicenseJournalProps = CompositionProps

const definition = {
  name: 'LicenseJournal',
  group: 'app-license',
  title: 'Route history | Subscriptions and licences',
  preset: ['log'],
} as const

export function LicenseJournalView(props: LicenseJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
