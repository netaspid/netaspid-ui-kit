import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Courier delivery. Supply a profile with three objects and three stages. */
export type CourierReportProps = CompositionProps & ExportProps

const definition = {
  name: 'CourierReport',
  group: 'app-courier',
  title: 'Export report | Courier delivery',
  preset: ['report'],
} as const

export function CourierReportView(props: CourierReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
