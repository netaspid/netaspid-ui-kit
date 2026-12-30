import { createPattern } from './patterns/Pattern'
import { MealBookingView } from './patterns/views/MealBooking'

export type { MealBookingProps } from './patterns/views/MealBooking'

/** Scheduled action / Delivery of food. */
export const MealBooking = createPattern(MealBookingView)
