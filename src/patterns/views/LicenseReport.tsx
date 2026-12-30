import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Subscriptions and licences. Supply a profile with three objects and three stages. */
export type LicenseReportProps = CompositionProps & ExportProps

const definition = {
  name: 'LicenseReport',
  group: 'app-license',
  title: 'Export report | Subscriptions and licences',
  preset: ['report'],
} as const

export function LicenseReportView(props: LicenseReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
