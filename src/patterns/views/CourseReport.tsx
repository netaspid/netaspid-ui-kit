import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Online learning. Supply a profile with three objects and three stages. */
export type CourseReportProps = CompositionProps & ExportProps

const definition = {
  name: 'CourseReport',
  group: 'app-course',
  title: 'Export report | Online learning',
  preset: ['report'],
} as const

export function CourseReportView(props: CourseReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
