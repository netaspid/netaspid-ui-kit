import { createPattern } from './patterns/Pattern'
import { SprintBookingView } from './patterns/views/SprintBooking'

export type { SprintBookingProps } from './patterns/views/SprintBooking'

/** Scheduled action / Team resources. */
export const SprintBooking = createPattern(SprintBookingView)
