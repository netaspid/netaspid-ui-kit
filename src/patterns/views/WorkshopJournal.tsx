import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Production. Supply a profile with three objects and three stages. */
export type WorkshopJournalProps = CompositionProps

const definition = {
  name: 'WorkshopJournal',
  group: 'app-workshop',
  title: 'Route history | Production',
  preset: ['log'],
} as const

export function WorkshopJournalView(props: WorkshopJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
