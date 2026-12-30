import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / On-site service. Supply a profile with three objects and three stages. */
export type FieldReportProps = CompositionProps & ExportProps

const definition = {
  name: 'FieldReport',
  group: 'app-field',
  title: 'Export report | On-site service',
  preset: ['report'],
} as const

export function FieldReportView(props: FieldReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
