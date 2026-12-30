import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Reverse logistics. Supply a profile with three objects and three stages. */
export type ReturnsReportProps = CompositionProps & ExportProps

const definition = {
  name: 'ReturnsReport',
  group: 'app-returns',
  title: 'Export report | Reverse logistics',
  preset: ['report'],
} as const

export function ReturnsReportView(props: ReturnsReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
