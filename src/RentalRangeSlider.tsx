import { createPattern } from './patterns/Pattern'
import { RentalRangeSliderView } from './patterns/views/RentalRangeSlider'

export type { RentalRangeSliderProps } from './patterns/views/RentalRangeSlider'

/** Boundaries / Rental of equipment. */
export const RentalRangeSlider = createPattern(RentalRangeSliderView)
