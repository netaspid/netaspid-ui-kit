import { createPattern } from './patterns/Pattern'
import { DesignBookingView } from './patterns/views/DesignBooking'

export type { DesignBookingProps } from './patterns/views/DesignBooking'

/** Scheduled action / Designing. */
export const DesignBooking = createPattern(DesignBookingView)
