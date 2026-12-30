import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / The power grid. Supply a profile with three objects and three stages. */
export type GridReportProps = CompositionProps & ExportProps

const definition = {
  name: 'GridReport',
  group: 'app-grid',
  title: 'Export report | The power grid',
  preset: ['report'],
} as const

export function GridReportView(props: GridReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
