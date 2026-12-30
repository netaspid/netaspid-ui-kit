import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Transportation. Supply a profile with three objects and three stages. */
export type CargoJournalProps = CompositionProps

const definition = {
  name: 'CargoJournal',
  group: 'app-cargo',
  title: 'Route history | Transportation',
  preset: ['log'],
} as const

export function CargoJournalView(props: CargoJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
