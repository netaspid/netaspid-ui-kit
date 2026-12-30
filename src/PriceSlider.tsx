import { createPattern } from './patterns/Pattern'
import { PriceSliderView } from './patterns/views/PriceSlider'

export type { PriceSliderProps } from './patterns/views/PriceSlider'

/** Volume tariff. */
export const PriceSlider = createPattern(PriceSliderView)
