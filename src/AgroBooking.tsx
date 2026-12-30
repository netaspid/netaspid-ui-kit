import { createPattern } from './patterns/Pattern'
import { AgroBookingView } from './patterns/views/AgroBooking'

export type { AgroBookingProps } from './patterns/views/AgroBooking'

/** Scheduled action / Greenhouses. */
export const AgroBooking = createPattern(AgroBookingView)
