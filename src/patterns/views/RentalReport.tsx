import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Rental of equipment. Supply a profile with three objects and three stages. */
export type RentalReportProps = CompositionProps & ExportProps

const definition = {
  name: 'RentalReport',
  group: 'app-rental',
  title: 'Export report | Rental of equipment',
  preset: ['report'],
} as const

export function RentalReportView(props: RentalReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
