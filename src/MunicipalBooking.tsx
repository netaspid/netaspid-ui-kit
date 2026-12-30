import { createPattern } from './patterns/Pattern'
import { MunicipalBookingView } from './patterns/views/MunicipalBooking'

export type { MunicipalBookingProps } from './patterns/views/MunicipalBooking'

/** Scheduled action / Urban services. */
export const MunicipalBooking = createPattern(MunicipalBookingView)
