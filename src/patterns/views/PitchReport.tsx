import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Advertising agency. Supply a profile with three objects and three stages. */
export type PitchReportProps = CompositionProps & ExportProps

const definition = {
  name: 'PitchReport',
  group: 'app-pitch',
  title: 'Export report | Advertising agency',
  preset: ['report'],
} as const

export function PitchReportView(props: PitchReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
