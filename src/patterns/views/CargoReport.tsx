import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Transportation. Supply a profile with three objects and three stages. */
export type CargoReportProps = CompositionProps & ExportProps

const definition = {
  name: 'CargoReport',
  group: 'app-cargo',
  title: 'Export report | Transportation',
  preset: ['report'],
} as const

export function CargoReportView(props: CargoReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
