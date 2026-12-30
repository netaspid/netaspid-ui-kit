import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Team resources. Supply a profile with three objects and three stages. */
export type SprintReportProps = CompositionProps & ExportProps

const definition = {
  name: 'SprintReport',
  group: 'app-sprint',
  title: 'Export report | Team resources',
  preset: ['report'],
} as const

export function SprintReportView(props: SprintReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
