import { createPattern } from './patterns/Pattern'
import { OnboardBookingView } from './patterns/views/OnboardBooking'

export type { OnboardBookingProps } from './patterns/views/OnboardBooking'

/** Scheduled action / Staff adaptation. */
export const OnboardBooking = createPattern(OnboardBookingView)
