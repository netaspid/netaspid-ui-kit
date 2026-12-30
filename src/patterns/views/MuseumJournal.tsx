import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Museum funds. Supply a profile with three objects and three stages. */
export type MuseumJournalProps = CompositionProps

const definition = {
  name: 'MuseumJournal',
  group: 'app-museum',
  title: 'Route history | Museum funds',
  preset: ['log'],
} as const

export function MuseumJournalView(props: MuseumJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
