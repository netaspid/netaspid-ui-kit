import { createPattern } from './patterns/Pattern'
import { WaterBookingView } from './patterns/views/WaterBooking'

export type { WaterBookingProps } from './patterns/views/WaterBooking'

/** Scheduled action / Water supply. */
export const WaterBooking = createPattern(WaterBookingView)
