import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Sports clubs. Supply a profile with three objects and three stages. */
export type SportReportProps = CompositionProps & ExportProps

const definition = {
  name: 'SportReport',
  group: 'app-sport',
  title: 'Export report | Sports clubs',
  preset: ['report'],
} as const

export function SportReportView(props: SportReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
