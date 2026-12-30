import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Streaming. Supply a profile with three objects and three stages. */
export type StreamReportProps = CompositionProps & ExportProps

const definition = {
  name: 'StreamReport',
  group: 'app-stream',
  title: 'Export report | Streaming',
  preset: ['report'],
} as const

export function StreamReportView(props: StreamReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
