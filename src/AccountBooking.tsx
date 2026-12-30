import { createPattern } from './patterns/Pattern'
import { AccountBookingView } from './patterns/views/AccountBooking'

export type { AccountBookingProps } from './patterns/views/AccountBooking'

/** Scheduled action / Banking. */
export const AccountBooking = createPattern(AccountBookingView)
