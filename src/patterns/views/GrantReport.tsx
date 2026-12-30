import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Grants. Supply a profile with three objects and three stages. */
export type GrantReportProps = CompositionProps & ExportProps

const definition = {
  name: 'GrantReport',
  group: 'app-grant',
  title: 'Export report | Grants',
  preset: ['report'],
} as const

export function GrantReportView(props: GrantReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
