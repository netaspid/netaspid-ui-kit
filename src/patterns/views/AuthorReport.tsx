import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Publisher. Supply a profile with three objects and three stages. */
export type AuthorReportProps = CompositionProps & ExportProps

const definition = {
  name: 'AuthorReport',
  group: 'app-author',
  title: 'Export report | Publisher',
  preset: ['report'],
} as const

export function AuthorReportView(props: AuthorReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
