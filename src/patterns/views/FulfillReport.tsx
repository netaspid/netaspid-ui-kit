import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Warehouse and equipment. Supply a profile with three objects and three stages. */
export type FulfillReportProps = CompositionProps & ExportProps

const definition = {
  name: 'FulfillReport',
  group: 'app-fulfill',
  title: 'Export report | Warehouse and equipment',
  preset: ['report'],
} as const

export function FulfillReportView(props: FulfillReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
