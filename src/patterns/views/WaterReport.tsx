import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Water supply. Supply a profile with three objects and three stages. */
export type WaterReportProps = CompositionProps & ExportProps

const definition = {
  name: 'WaterReport',
  group: 'app-water',
  title: 'Export report | Water supply',
  preset: ['report'],
} as const

export function WaterReportView(props: WaterReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
