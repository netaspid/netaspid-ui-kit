import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Contracts. Supply a profile with three objects and three stages. */
export type ContractReportProps = CompositionProps & ExportProps

const definition = {
  name: 'ContractReport',
  group: 'app-contract',
  title: 'Export report | Contracts',
  preset: ['report'],
} as const

export function ContractReportView(props: ContractReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
