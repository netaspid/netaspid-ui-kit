import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Budget planning. Supply a profile with three objects and three stages. */
export type BudgetReportProps = CompositionProps & ExportProps

const definition = {
  name: 'BudgetReport',
  group: 'app-budget',
  title: 'Export report | Budget planning',
  preset: ['report'],
} as const

export function BudgetReportView(props: BudgetReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
