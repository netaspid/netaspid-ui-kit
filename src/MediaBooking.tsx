import { createPattern } from './patterns/Pattern'
import { MediaBookingView } from './patterns/views/MediaBooking'

export type { MediaBookingProps } from './patterns/views/MediaBooking'

/** Scheduled action / Media planning. */
export const MediaBooking = createPattern(MediaBookingView)
