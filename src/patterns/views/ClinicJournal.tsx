import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Enrollment in the clinic. Supply a profile with three objects and three stages. */
export type ClinicJournalProps = CompositionProps

const definition = {
  name: 'ClinicJournal',
  group: 'app-clinic',
  title: 'Route history | Enrollment in the clinic',
  preset: ['log'],
} as const

export function ClinicJournalView(props: ClinicJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
