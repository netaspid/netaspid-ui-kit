import { createPattern } from './patterns/Pattern'
import { TableBookingView } from './patterns/views/TableBooking'

export type { TableBookingProps } from './patterns/views/TableBooking'

/** Scheduled action / Restaurant. */
export const TableBooking = createPattern(TableBookingView)
