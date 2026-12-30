import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Sports clubs. Supply a profile with three objects and three stages. */
export type SportJournalProps = CompositionProps

const definition = {
  name: 'SportJournal',
  group: 'app-sport',
  title: 'Route history | Sports clubs',
  preset: ['log'],
} as const

export function SportJournalView(props: SportJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
