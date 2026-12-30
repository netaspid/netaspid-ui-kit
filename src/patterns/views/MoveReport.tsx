import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Relocations. Supply a profile with three objects and three stages. */
export type MoveReportProps = CompositionProps & ExportProps

const definition = {
  name: 'MoveReport',
  group: 'app-move',
  title: 'Export report | Relocations',
  preset: ['report'],
} as const

export function MoveReportView(props: MoveReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
