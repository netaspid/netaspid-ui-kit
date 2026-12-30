import { createPattern } from './patterns/Pattern'
import { SalonTimeSlotsView } from './patterns/views/SalonTimeSlots'

export type { SalonTimeSlotsProps } from './patterns/views/SalonTimeSlots'

/** Slots / Salons and services. */
export const SalonTimeSlots = createPattern(SalonTimeSlotsView)
