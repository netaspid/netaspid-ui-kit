import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / The railway. Supply a profile with three objects and three stages. */
export type RailReportProps = CompositionProps & ExportProps

const definition = {
  name: 'RailReport',
  group: 'app-rail',
  title: 'Export report | The railway',
  preset: ['report'],
} as const

export function RailReportView(props: RailReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
