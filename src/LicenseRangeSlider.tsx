import { createPattern } from './patterns/Pattern'
import { LicenseRangeSliderView } from './patterns/views/LicenseRangeSlider'

export type { LicenseRangeSliderProps } from './patterns/views/LicenseRangeSlider'

/** Boundaries / Subscriptions and licences. */
export const LicenseRangeSlider = createPattern(LicenseRangeSliderView)
