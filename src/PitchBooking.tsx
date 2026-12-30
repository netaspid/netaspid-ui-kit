import { createPattern } from './patterns/Pattern'
import { PitchBookingView } from './patterns/views/PitchBooking'

export type { PitchBookingProps } from './patterns/views/PitchBooking'

/** Scheduled action / Advertising agency. */
export const PitchBooking = createPattern(PitchBookingView)
