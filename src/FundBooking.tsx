import { createPattern } from './patterns/Pattern'
import { FundBookingView } from './patterns/views/FundBooking'

export type { FundBookingProps } from './patterns/views/FundBooking'

/** Scheduled action / Charity. */
export const FundBooking = createPattern(FundBookingView)
