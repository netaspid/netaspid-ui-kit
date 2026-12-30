import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Real estate. Supply a profile with three objects and three stages. */
export type EstateReportProps = CompositionProps & ExportProps

const definition = {
  name: 'EstateReport',
  group: 'app-estate',
  title: 'Export report | Real estate',
  preset: ['report'],
} as const

export function EstateReportView(props: EstateReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
