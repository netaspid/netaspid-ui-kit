import { createPattern } from './patterns/Pattern'
import { HotelSelectionTotalView } from './patterns/views/HotelSelectionTotal'

export type { HotelSelectionTotalProps } from './patterns/views/HotelSelectionTotal'

/** Selection total / Hotels. */
export const HotelSelectionTotal = createPattern(HotelSelectionTotalView)
