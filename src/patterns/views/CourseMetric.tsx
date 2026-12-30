import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Online learning. Supply a profile with three objects and three stages. */
export type CourseMetricProps = CompositionProps

const definition = {
  name: 'CourseMetric',
  group: 'app-course',
  title: 'Period indicator | Online learning',
  preset: ['metric'],
} as const

export function CourseMetricView(props: CourseMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
