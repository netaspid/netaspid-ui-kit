import { createPattern } from './patterns/Pattern'
import { LocaleBookingView } from './patterns/views/LocaleBooking'

export type { LocaleBookingProps } from './patterns/views/LocaleBooking'

/** Scheduled action / Translations. */
export const LocaleBooking = createPattern(LocaleBookingView)
