import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Urban services. Supply a profile with three objects and three stages. */
export type MunicipalReportProps = CompositionProps & ExportProps

const definition = {
  name: 'MunicipalReport',
  group: 'app-municipal',
  title: 'Export report | Urban services',
  preset: ['report'],
} as const

export function MunicipalReportView(props: MunicipalReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
