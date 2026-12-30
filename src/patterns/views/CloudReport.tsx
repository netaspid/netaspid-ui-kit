import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Cloud resources. Supply a profile with three objects and three stages. */
export type CloudReportProps = CompositionProps & ExportProps

const definition = {
  name: 'CloudReport',
  group: 'app-cloud',
  title: 'Export report | Cloud resources',
  preset: ['report'],
} as const

export function CloudReportView(props: CloudReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
