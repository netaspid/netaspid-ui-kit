import { createPattern } from './patterns/Pattern'
import { WorkshopBookingView } from './patterns/views/WorkshopBooking'

export type { WorkshopBookingProps } from './patterns/views/WorkshopBooking'

/** Scheduled action / Production. */
export const WorkshopBooking = createPattern(WorkshopBookingView)
