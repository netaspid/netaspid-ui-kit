import { createPattern } from './patterns/Pattern'
import { ReturnsBookingView } from './patterns/views/ReturnsBooking'

export type { ReturnsBookingProps } from './patterns/views/ReturnsBooking'

/** Scheduled action / Reverse logistics. */
export const ReturnsBooking = createPattern(ReturnsBookingView)
