import { createPattern } from './patterns/Pattern'
import { ExpenseBookingView } from './patterns/views/ExpenseBooking'

export type { ExpenseBookingProps } from './patterns/views/ExpenseBooking'

/** Scheduled action / Advance reports. */
export const ExpenseBooking = createPattern(ExpenseBookingView)
