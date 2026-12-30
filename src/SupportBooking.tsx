import { createPattern } from './patterns/Pattern'
import { SupportBookingView } from './patterns/views/SupportBooking'

export type { SupportBookingProps } from './patterns/views/SupportBooking'

/** Scheduled action / Support. */
export const SupportBooking = createPattern(SupportBookingView)
