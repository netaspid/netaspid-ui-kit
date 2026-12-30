import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Advance reports. Supply a profile with three objects and three stages. */
export type ExpenseThresholdProps = CompositionProps

const definition = {
  name: 'ExpenseThreshold',
  group: 'app-expense',
  title: 'Threshold check | Advance reports',
  preset: ['limit'],
} as const

export function ExpenseThresholdView(props: ExpenseThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
