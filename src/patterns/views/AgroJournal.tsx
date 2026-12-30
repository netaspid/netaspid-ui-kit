import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Greenhouses. Supply a profile with three objects and three stages. */
export type AgroJournalProps = CompositionProps

const definition = {
  name: 'AgroJournal',
  group: 'app-agro',
  title: 'Route history | Greenhouses',
  preset: ['log'],
} as const

export function AgroJournalView(props: AgroJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
