import { createPattern } from './patterns/Pattern'
import { CloudRangeSliderView } from './patterns/views/CloudRangeSlider'

export type { CloudRangeSliderProps } from './patterns/views/CloudRangeSlider'

/** Boundaries / Cloud resources. */
export const CloudRangeSlider = createPattern(CloudRangeSliderView)
