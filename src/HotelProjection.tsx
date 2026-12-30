import { createPattern } from './patterns/Pattern'
import { HotelProjectionView } from './patterns/views/HotelProjection'

export type { HotelProjectionProps } from './patterns/views/HotelProjection'

/** Period forecast / Hotels. */
export const HotelProjection = createPattern(HotelProjectionView)
