import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Tickets and events. Supply a profile with three objects and three stages. */
export type VenueReportProps = CompositionProps & ExportProps

const definition = {
  name: 'VenueReport',
  group: 'app-venue',
  title: 'Export report | Tickets and events',
  preset: ['report'],
} as const

export function VenueReportView(props: VenueReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
