import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Greenhouses. Supply a profile with three objects and three stages. */
export type AgroReportProps = CompositionProps & ExportProps

const definition = {
  name: 'AgroReport',
  group: 'app-agro',
  title: 'Export report | Greenhouses',
  preset: ['report'],
} as const

export function AgroReportView(props: AgroReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
