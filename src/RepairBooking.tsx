import { createPattern } from './patterns/Pattern'
import { RepairBookingView } from './patterns/views/RepairBooking'

export type { RepairBookingProps } from './patterns/views/RepairBooking'

/** Scheduled action / Repair of machinery. */
export const RepairBooking = createPattern(RepairBookingView)
