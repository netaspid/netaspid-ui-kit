import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Printing. Supply a profile with three objects and three stages. */
export type PrintReportProps = CompositionProps & ExportProps

const definition = {
  name: 'PrintReport',
  group: 'app-print',
  title: 'Export report | Printing',
  preset: ['report'],
} as const

export function PrintReportView(props: PrintReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
