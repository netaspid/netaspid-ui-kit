import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Fleet management. Supply a profile with three objects and three stages. */
export type FleetReportProps = CompositionProps & ExportProps

const definition = {
  name: 'FleetReport',
  group: 'app-fleet',
  title: 'Export report | Fleet management',
  preset: ['report'],
} as const

export function FleetReportView(props: FleetReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
