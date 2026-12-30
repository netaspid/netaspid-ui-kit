import { createPattern } from './patterns/Pattern'
import { FleetBookingView } from './patterns/views/FleetBooking'

export type { FleetBookingProps } from './patterns/views/FleetBooking'

/** Scheduled action / Fleet management. */
export const FleetBooking = createPattern(FleetBookingView)
