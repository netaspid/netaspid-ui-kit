import { createPattern } from './patterns/Pattern'
import { MoveBookingView } from './patterns/views/MoveBooking'

export type { MoveBookingProps } from './patterns/views/MoveBooking'

/** Scheduled action / Relocations. */
export const MoveBooking = createPattern(MoveBookingView)
