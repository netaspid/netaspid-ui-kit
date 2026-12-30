import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Advance reports. Supply a profile with three objects and three stages. */
export type ExpenseMetricProps = CompositionProps

const definition = {
  name: 'ExpenseMetric',
  group: 'app-expense',
  title: 'Period indicator | Advance reports',
  preset: ['metric'],
} as const

export function ExpenseMetricView(props: ExpenseMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
