import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Advance reports. Supply a profile with three objects and three stages. */
export type ExpenseReportProps = CompositionProps & ExportProps

const definition = {
  name: 'ExpenseReport',
  group: 'app-expense',
  title: 'Export report | Advance reports',
  preset: ['report'],
} as const

export function ExpenseReportView(props: ExpenseReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
