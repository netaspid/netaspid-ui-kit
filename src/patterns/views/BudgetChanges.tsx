import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Budget planning. Supply a profile with three objects and three stages. */
export type BudgetChangesProps = CompositionProps

const definition = {
  name: 'BudgetChanges',
  group: 'app-budget',
  title: 'Change preview | Budget planning',
  preset: ['audit'],
} as const

export function BudgetChangesView(props: BudgetChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
