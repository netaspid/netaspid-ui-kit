import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Budget planning. Supply a profile with three objects and three stages. */
export type BudgetTransferProps = CompositionProps

const definition = {
  name: 'BudgetTransfer',
  group: 'app-budget',
  title: 'Ownership transfer | Budget planning',
  preset: ['handoff'],
} as const

export function BudgetTransferView(props: BudgetTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
