import { createPattern } from './patterns/Pattern'
import { FundRangeSliderView } from './patterns/views/FundRangeSlider'

export type { FundRangeSliderProps } from './patterns/views/FundRangeSlider'

/** Boundaries / Charity. */
export const FundRangeSlider = createPattern(FundRangeSliderView)
