import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Online learning. Supply a profile with three objects and three stages. */
export type CourseChecklistProps = CompositionProps

const definition = {
  name: 'CourseChecklist',
  group: 'app-course',
  title: 'Completeness check | Online learning',
  preset: ['quality'],
} as const

export function CourseChecklistView(props: CourseChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
