import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Media planning. Supply a profile with three objects and three stages. */
export type MediaReportProps = CompositionProps & ExportProps

const definition = {
  name: 'MediaReport',
  group: 'app-media',
  title: 'Export report | Media planning',
  preset: ['report'],
} as const

export function MediaReportView(props: MediaReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
