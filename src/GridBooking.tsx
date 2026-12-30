import { createPattern } from './patterns/Pattern'
import { GridBookingView } from './patterns/views/GridBooking'

export type { GridBookingProps } from './patterns/views/GridBooking'

/** Scheduled action / The power grid. */
export const GridBooking = createPattern(GridBookingView)
