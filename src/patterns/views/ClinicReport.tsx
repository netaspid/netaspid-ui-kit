import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Enrollment in the clinic. Supply a profile with three objects and three stages. */
export type ClinicReportProps = CompositionProps & ExportProps

const definition = {
  name: 'ClinicReport',
  group: 'app-clinic',
  title: 'Export report | Enrollment in the clinic',
  preset: ['report'],
} as const

export function ClinicReportView(props: ClinicReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
