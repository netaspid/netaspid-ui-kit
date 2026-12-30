import { createPattern } from './patterns/Pattern'
import { HotelStatusActionView } from './patterns/views/HotelStatusAction'

export type { HotelStatusActionProps } from './patterns/views/HotelStatusAction'

/** Status action / Hotels. */
export const HotelStatusAction = createPattern(HotelStatusActionView)
