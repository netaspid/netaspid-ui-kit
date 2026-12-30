import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Boundaries / Budget planning. Supply a profile with three objects and three stages. */
export type BudgetRangeSliderProps = CompositionProps & NavigationProps

const definition = {
  name: 'BudgetRangeSlider',
  group: 'app-budget',
  title: 'Boundaries | Budget planning',
  preset: ['special2'],
} as const

export function BudgetRangeSliderView(props: BudgetRangeSliderProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
