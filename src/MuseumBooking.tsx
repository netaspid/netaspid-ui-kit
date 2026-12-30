import { createPattern } from './patterns/Pattern'
import { MuseumBookingView } from './patterns/views/MuseumBooking'

export type { MuseumBookingProps } from './patterns/views/MuseumBooking'

/** Scheduled action / Museum funds. */
export const MuseumBooking = createPattern(MuseumBookingView)
