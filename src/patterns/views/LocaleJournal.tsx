import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Translations. Supply a profile with three objects and three stages. */
export type LocaleJournalProps = CompositionProps

const definition = {
  name: 'LocaleJournal',
  group: 'app-locale',
  title: 'Route history | Translations',
  preset: ['log'],
} as const

export function LocaleJournalView(props: LocaleJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
