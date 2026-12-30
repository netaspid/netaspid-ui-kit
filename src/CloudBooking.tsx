import { createPattern } from './patterns/Pattern'
import { CloudBookingView } from './patterns/views/CloudBooking'

export type { CloudBookingProps } from './patterns/views/CloudBooking'

/** Scheduled action / Cloud resources. */
export const CloudBooking = createPattern(CloudBookingView)
