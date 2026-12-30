import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Staff selection. Supply a profile with three objects and three stages. */
export type RecruitJournalProps = CompositionProps

const definition = {
  name: 'RecruitJournal',
  group: 'app-recruit',
  title: 'Route history | Staff selection',
  preset: ['log'],
} as const

export function RecruitJournalView(props: RecruitJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
