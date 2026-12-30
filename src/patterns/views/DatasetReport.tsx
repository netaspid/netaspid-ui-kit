import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Data markup. Supply a profile with three objects and three stages. */
export type DatasetReportProps = CompositionProps & ExportProps

const definition = {
  name: 'DatasetReport',
  group: 'app-dataset',
  title: 'Export report | Data markup',
  preset: ['report'],
} as const

export function DatasetReportView(props: DatasetReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
