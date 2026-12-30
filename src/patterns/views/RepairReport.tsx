import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Repair of machinery. Supply a profile with three objects and three stages. */
export type RepairReportProps = CompositionProps & ExportProps

const definition = {
  name: 'RepairReport',
  group: 'app-repair',
  title: 'Export report | Repair of machinery',
  preset: ['report'],
} as const

export function RepairReportView(props: RepairReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
