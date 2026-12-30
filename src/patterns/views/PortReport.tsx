import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Maritime logistics. Supply a profile with three objects and three stages. */
export type PortReportProps = CompositionProps & ExportProps

const definition = {
  name: 'PortReport',
  group: 'app-port',
  title: 'Export report | Maritime logistics',
  preset: ['report'],
} as const

export function PortReportView(props: PortReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
