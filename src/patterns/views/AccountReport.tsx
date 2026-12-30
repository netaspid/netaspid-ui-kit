import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Banking. Supply a profile with three objects and three stages. */
export type AccountReportProps = CompositionProps & ExportProps

const definition = {
  name: 'AccountReport',
  group: 'app-account',
  title: 'Export report | Banking',
  preset: ['report'],
} as const

export function AccountReportView(props: AccountReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
