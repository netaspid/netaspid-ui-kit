import { createPattern } from './patterns/Pattern'
import { LibraryBookingView } from './patterns/views/LibraryBooking'

export type { LibraryBookingProps } from './patterns/views/LibraryBooking'

/** Scheduled action / Library. */
export const LibraryBooking = createPattern(LibraryBookingView)
