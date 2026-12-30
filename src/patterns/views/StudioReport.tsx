import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Photo studios. Supply a profile with three objects and three stages. */
export type StudioReportProps = CompositionProps & ExportProps

const definition = {
  name: 'StudioReport',
  group: 'app-studio',
  title: 'Export report | Photo studios',
  preset: ['report'],
} as const

export function StudioReportView(props: StudioReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
