import { createPattern } from './patterns/Pattern'
import { FulfillBookingView } from './patterns/views/FulfillBooking'

export type { FulfillBookingProps } from './patterns/views/FulfillBooking'

/** Scheduled action / Warehouse and equipment. */
export const FulfillBooking = createPattern(FulfillBookingView)
