import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Development of software. Supply a profile with three objects and three stages. */
export type DevReportProps = CompositionProps & ExportProps

const definition = {
  name: 'DevReport',
  group: 'app-dev',
  title: 'Export report | Development of software',
  preset: ['report'],
} as const

export function DevReportView(props: DevReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
