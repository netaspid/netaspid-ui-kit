import { createPattern } from './patterns/Pattern'
import { BookingPageView } from './patterns/views/BookingPage'

export type { BookingPageProps } from './patterns/views/BookingPage'

/** Booking choices. */
export const BookingPage = createPattern(BookingPageView)
