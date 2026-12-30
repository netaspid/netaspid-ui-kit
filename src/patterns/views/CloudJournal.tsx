import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Cloud resources. Supply a profile with three objects and three stages. */
export type CloudJournalProps = CompositionProps

const definition = {
  name: 'CloudJournal',
  group: 'app-cloud',
  title: 'Route history | Cloud resources',
  preset: ['log'],
} as const

export function CloudJournalView(props: CloudJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
