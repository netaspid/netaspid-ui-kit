import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Restaurant. Supply a profile with three objects and three stages. */
export type TableReportProps = CompositionProps & ExportProps

const definition = {
  name: 'TableReport',
  group: 'app-table',
  title: 'Export report | Restaurant',
  preset: ['report'],
} as const

export function TableReportView(props: TableReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
