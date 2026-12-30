import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Air quality. Supply a profile with three objects and three stages. */
export type AirReportProps = CompositionProps & ExportProps

const definition = {
  name: 'AirReport',
  group: 'app-air',
  title: 'Export report | Air quality',
  preset: ['report'],
} as const

export function AirReportView(props: AirReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
