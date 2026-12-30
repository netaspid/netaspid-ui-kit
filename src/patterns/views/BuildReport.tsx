import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Assembling systems. Supply a profile with three objects and three stages. */
export type BuildReportProps = CompositionProps & ExportProps

const definition = {
  name: 'BuildReport',
  group: 'app-build',
  title: 'Export report | Assembling systems',
  preset: ['report'],
} as const

export function BuildReportView(props: BuildReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
