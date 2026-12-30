import { createPattern } from './patterns/Pattern'
import { ContentBookingView } from './patterns/views/ContentBooking'

export type { ContentBookingProps } from './patterns/views/ContentBooking'

/** Scheduled action / Editorial. */
export const ContentBooking = createPattern(ContentBookingView)
