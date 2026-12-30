import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Budget planning. Supply a profile with three objects and three stages. */
export type BudgetStageMapProps = CompositionProps

const definition = {
  name: 'BudgetStageMap',
  group: 'app-budget',
  title: 'Transition matrix | Budget planning',
  preset: ['matrix'],
} as const

export function BudgetStageMapView(props: BudgetStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
