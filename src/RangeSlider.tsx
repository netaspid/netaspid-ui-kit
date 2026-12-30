import { createPattern } from './patterns/Pattern'
import { RangeSliderView } from './patterns/views/RangeSlider'

export type { RangeSliderProps } from './patterns/views/RangeSlider'

/** Two limiters. */
export const RangeSlider = createPattern(RangeSliderView)
