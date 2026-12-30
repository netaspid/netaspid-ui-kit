import { createPattern } from './patterns/Pattern'
import { SolarBookingView } from './patterns/views/SolarBooking'

export type { SolarBookingProps } from './patterns/views/SolarBooking'

/** Scheduled action / Solar power. */
export const SolarBooking = createPattern(SolarBookingView)
