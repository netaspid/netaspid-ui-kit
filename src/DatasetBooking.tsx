import { createPattern } from './patterns/Pattern'
import { DatasetBookingView } from './patterns/views/DatasetBooking'

export type { DatasetBookingProps } from './patterns/views/DatasetBooking'

/** Scheduled action / Data markup. */
export const DatasetBooking = createPattern(DatasetBookingView)
