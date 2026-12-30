import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Urban services. Supply a profile with three objects and three stages. */
export type MunicipalJournalProps = CompositionProps

const definition = {
  name: 'MunicipalJournal',
  group: 'app-municipal',
  title: 'Route history | Urban services',
  preset: ['log'],
} as const

export function MunicipalJournalView(props: MunicipalJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
