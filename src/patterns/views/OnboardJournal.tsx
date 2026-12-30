import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Staff adaptation. Supply a profile with three objects and three stages. */
export type OnboardJournalProps = CompositionProps

const definition = {
  name: 'OnboardJournal',
  group: 'app-onboard',
  title: 'Route history | Staff adaptation',
  preset: ['log'],
} as const

export function OnboardJournalView(props: OnboardJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
