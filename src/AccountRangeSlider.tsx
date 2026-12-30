import { createPattern } from './patterns/Pattern'
import { AccountRangeSliderView } from './patterns/views/AccountRangeSlider'

export type { AccountRangeSliderProps } from './patterns/views/AccountRangeSlider'

/** Boundaries / Banking. */
export const AccountRangeSlider = createPattern(AccountRangeSliderView)
