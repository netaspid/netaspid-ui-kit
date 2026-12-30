import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Salons and services. Supply a profile with three objects and three stages. */
export type SalonReportProps = CompositionProps & ExportProps

const definition = {
  name: 'SalonReport',
  group: 'app-salon',
  title: 'Export report | Salons and services',
  preset: ['report'],
} as const

export function SalonReportView(props: SalonReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
