import { createPattern } from './patterns/Pattern'
import { LicenseBookingView } from './patterns/views/LicenseBooking'

export type { LicenseBookingProps } from './patterns/views/LicenseBooking'

/** Scheduled action / Subscriptions and licences. */
export const LicenseBooking = createPattern(LicenseBookingView)
