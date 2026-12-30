import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Negotiating. Supply a profile with three objects and three stages. */
export type MeetReportProps = CompositionProps & ExportProps

const definition = {
  name: 'MeetReport',
  group: 'app-meet',
  title: 'Export report | Negotiating',
  preset: ['report'],
} as const

export function MeetReportView(props: MeetReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
