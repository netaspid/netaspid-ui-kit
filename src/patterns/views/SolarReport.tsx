import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Solar power. Supply a profile with three objects and three stages. */
export type SolarReportProps = CompositionProps & ExportProps

const definition = {
  name: 'SolarReport',
  group: 'app-solar',
  title: 'Export report | Solar power',
  preset: ['report'],
} as const

export function SolarReportView(props: SolarReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
