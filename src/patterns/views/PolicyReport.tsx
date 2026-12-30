import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Insurance. Supply a profile with three objects and three stages. */
export type PolicyReportProps = CompositionProps & ExportProps

const definition = {
  name: 'PolicyReport',
  group: 'app-policy',
  title: 'Export report | Insurance',
  preset: ['report'],
} as const

export function PolicyReportView(props: PolicyReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
