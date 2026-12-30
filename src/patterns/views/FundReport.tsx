import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Charity. Supply a profile with three objects and three stages. */
export type FundReportProps = CompositionProps & ExportProps

const definition = {
  name: 'FundReport',
  group: 'app-fund',
  title: 'Export report | Charity',
  preset: ['report'],
} as const

export function FundReportView(props: FundReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
