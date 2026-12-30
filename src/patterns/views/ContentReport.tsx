import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Editorial. Supply a profile with three objects and three stages. */
export type ContentReportProps = CompositionProps & ExportProps

const definition = {
  name: 'ContentReport',
  group: 'app-content',
  title: 'Export report | Editorial',
  preset: ['report'],
} as const

export function ContentReportView(props: ContentReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
