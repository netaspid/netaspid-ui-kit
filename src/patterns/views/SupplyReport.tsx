import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Procurement. Supply a profile with three objects and three stages. */
export type SupplyReportProps = CompositionProps & ExportProps

const definition = {
  name: 'SupplyReport',
  group: 'app-supply',
  title: 'Export report | Procurement',
  preset: ['report'],
} as const

export function SupplyReportView(props: SupplyReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
