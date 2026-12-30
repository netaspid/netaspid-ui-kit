import { createPattern } from './patterns/Pattern'
import { CompareSliderView } from './patterns/views/CompareSlider'

export type { CompareSliderProps } from './patterns/views/CompareSlider'

/** Limit of comparison. */
export const CompareSlider = createPattern(CompareSliderView)
