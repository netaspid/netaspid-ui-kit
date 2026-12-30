import { createPattern } from './patterns/Pattern'
import { CargoBookingView } from './patterns/views/CargoBooking'

export type { CargoBookingProps } from './patterns/views/CargoBooking'

/** Scheduled action / Transportation. */
export const CargoBooking = createPattern(CargoBookingView)
