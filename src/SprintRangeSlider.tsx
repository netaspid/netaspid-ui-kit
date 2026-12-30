import { createPattern } from './patterns/Pattern'
import { SprintRangeSliderView } from './patterns/views/SprintRangeSlider'

export type { SprintRangeSliderProps } from './patterns/views/SprintRangeSlider'

/** Boundaries / Team resources. */
export const SprintRangeSlider = createPattern(SprintRangeSliderView)
