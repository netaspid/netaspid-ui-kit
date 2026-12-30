import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Telecom. Supply a profile with three objects and three stages. */
export type TowerReportProps = CompositionProps & ExportProps

const definition = {
  name: 'TowerReport',
  group: 'app-tower',
  title: 'Export report | Telecom',
  preset: ['report'],
} as const

export function TowerReportView(props: TowerReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
