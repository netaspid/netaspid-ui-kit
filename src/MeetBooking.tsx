import { createPattern } from './patterns/Pattern'
import { MeetBookingView } from './patterns/views/MeetBooking'

export type { MeetBookingProps } from './patterns/views/MeetBooking'

/** Scheduled action / Negotiating. */
export const MeetBooking = createPattern(MeetBookingView)
