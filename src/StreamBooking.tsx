import { createPattern } from './patterns/Pattern'
import { StreamBookingView } from './patterns/views/StreamBooking'

export type { StreamBookingProps } from './patterns/views/StreamBooking'

/** Scheduled action / Streaming. */
export const StreamBooking = createPattern(StreamBookingView)
