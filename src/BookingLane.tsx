import { createPattern } from './patterns/Pattern'
import { BookingLaneView } from './patterns/views/BookingLane'

export type { BookingLaneProps } from './patterns/views/BookingLane'

/** Employment lane. */
export const BookingLane = createPattern(BookingLaneView)
