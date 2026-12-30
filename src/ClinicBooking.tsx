import { createPattern } from './patterns/Pattern'
import { ClinicBookingView } from './patterns/views/ClinicBooking'

export type { ClinicBookingProps } from './patterns/views/ClinicBooking'

/** Scheduled action / Enrollment in the clinic. */
export const ClinicBooking = createPattern(ClinicBookingView)
