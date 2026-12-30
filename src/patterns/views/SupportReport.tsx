import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Support. Supply a profile with three objects and three stages. */
export type SupportReportProps = CompositionProps & ExportProps

const definition = {
  name: 'SupportReport',
  group: 'app-support',
  title: 'Export report | Support',
  preset: ['report'],
} as const

export function SupportReportView(props: SupportReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
