import { createPattern } from './patterns/Pattern'
import { HotelThresholdView } from './patterns/views/HotelThreshold'

export type { HotelThresholdProps } from './patterns/views/HotelThreshold'

/** Threshold check / Hotels. */
export const HotelThreshold = createPattern(HotelThresholdView)
