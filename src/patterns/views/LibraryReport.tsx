import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Library. Supply a profile with three objects and three stages. */
export type LibraryReportProps = CompositionProps & ExportProps

const definition = {
  name: 'LibraryReport',
  group: 'app-library',
  title: 'Export report | Library',
  preset: ['report'],
} as const

export function LibraryReportView(props: LibraryReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
