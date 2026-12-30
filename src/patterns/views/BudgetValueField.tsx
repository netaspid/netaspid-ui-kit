import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Budget planning. Supply a profile with three objects and three stages. */
export type BudgetValueFieldProps = CompositionProps

const definition = {
  name: 'BudgetValueField',
  group: 'app-budget',
  title: 'Baseline deviation | Budget planning',
  preset: ['unit'],
} as const

export function BudgetValueFieldView(props: BudgetValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
