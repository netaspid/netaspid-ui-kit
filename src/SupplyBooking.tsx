import { createPattern } from './patterns/Pattern'
import { SupplyBookingView } from './patterns/views/SupplyBooking'

export type { SupplyBookingProps } from './patterns/views/SupplyBooking'

/** Scheduled action / Procurement. */
export const SupplyBooking = createPattern(SupplyBookingView)
