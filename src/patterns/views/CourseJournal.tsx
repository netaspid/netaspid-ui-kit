import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Online learning. Supply a profile with three objects and three stages. */
export type CourseJournalProps = CompositionProps

const definition = {
  name: 'CourseJournal',
  group: 'app-course',
  title: 'Route history | Online learning',
  preset: ['log'],
} as const

export function CourseJournalView(props: CourseJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
