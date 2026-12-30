import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Online learning. Supply a profile with three objects and three stages. */
export type CourseStageMapProps = CompositionProps

const definition = {
  name: 'CourseStageMap',
  group: 'app-course',
  title: 'Transition matrix | Online learning',
  preset: ['matrix'],
} as const

export function CourseStageMapView(props: CourseStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
