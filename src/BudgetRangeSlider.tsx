import { createPattern } from './patterns/Pattern'
import { BudgetRangeSliderView } from './patterns/views/BudgetRangeSlider'

export type { BudgetRangeSliderProps } from './patterns/views/BudgetRangeSlider'

/** Boundaries / Budget planning. */
export const BudgetRangeSlider = createPattern(BudgetRangeSliderView)
