import { createPattern } from './patterns/Pattern'
import { HotelShareView } from './patterns/views/HotelShare'

export type { HotelShareProps } from './patterns/views/HotelShare'

/** Metric breakdown / Hotels. */
export const HotelShare = createPattern(HotelShareView)
