import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Online learning. Supply a profile with three objects and three stages. */
export type CourseThresholdProps = CompositionProps

const definition = {
  name: 'CourseThreshold',
  group: 'app-course',
  title: 'Threshold check | Online learning',
  preset: ['limit'],
} as const

export function CourseThresholdView(props: CourseThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
