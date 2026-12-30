import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Assembling systems. Supply a profile with three objects and three stages. */
export type BuildJournalProps = CompositionProps

const definition = {
  name: 'BuildJournal',
  group: 'app-build',
  title: 'Route history | Assembling systems',
  preset: ['log'],
} as const

export function BuildJournalView(props: BuildJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
