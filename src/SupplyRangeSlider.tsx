import { createPattern } from './patterns/Pattern'
import { SupplyRangeSliderView } from './patterns/views/SupplyRangeSlider'

export type { SupplyRangeSliderProps } from './patterns/views/SupplyRangeSlider'

/** Boundaries / Procurement. */
export const SupplyRangeSlider = createPattern(SupplyRangeSliderView)
