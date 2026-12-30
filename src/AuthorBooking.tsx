import { createPattern } from './patterns/Pattern'
import { AuthorBookingView } from './patterns/views/AuthorBooking'

export type { AuthorBookingProps } from './patterns/views/AuthorBooking'

/** Scheduled action / Publisher. */
export const AuthorBooking = createPattern(AuthorBookingView)
