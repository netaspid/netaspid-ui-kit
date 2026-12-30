import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Parking. Supply a profile with three objects and three stages. */
export type ParkingReportProps = CompositionProps & ExportProps

const definition = {
  name: 'ParkingReport',
  group: 'app-parking',
  title: 'Export report | Parking',
  preset: ['report'],
} as const

export function ParkingReportView(props: ParkingReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
