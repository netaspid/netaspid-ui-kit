import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Online learning. Supply a profile with three objects and three stages. */
export type CourseRankProps = CompositionProps

const definition = {
  name: 'CourseRank',
  group: 'app-course',
  title: 'Ranking | Online learning',
  preset: ['rank'],
} as const

export function CourseRankView(props: CourseRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
