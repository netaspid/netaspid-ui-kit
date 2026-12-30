import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Autoservice. Supply a profile with three objects and three stages. */
export type GarageReportProps = CompositionProps & ExportProps

const definition = {
  name: 'GarageReport',
  group: 'app-garage',
  title: 'Export report | Autoservice',
  preset: ['report'],
} as const

export function GarageReportView(props: GarageReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
