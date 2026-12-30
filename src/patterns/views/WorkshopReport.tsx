import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Production. Supply a profile with three objects and three stages. */
export type WorkshopReportProps = CompositionProps & ExportProps

const definition = {
  name: 'WorkshopReport',
  group: 'app-workshop',
  title: 'Export report | Production',
  preset: ['report'],
} as const

export function WorkshopReportView(props: WorkshopReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
