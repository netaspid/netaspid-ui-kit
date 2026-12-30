import { createPattern } from './patterns/Pattern'
import { TowerBookingView } from './patterns/views/TowerBooking'

export type { TowerBookingProps } from './patterns/views/TowerBooking'

/** Scheduled action / Telecom. */
export const TowerBooking = createPattern(TowerBookingView)
