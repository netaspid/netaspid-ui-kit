import { createPattern } from './patterns/Pattern'
import { HotelPairView } from './patterns/views/HotelPair'

export type { HotelPairProps } from './patterns/views/HotelPair'

/** Record comparison / Hotels. */
export const HotelPair = createPattern(HotelPairView)
