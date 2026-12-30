import { createPattern } from './patterns/Pattern'
import { GarageTimeSlotsView } from './patterns/views/GarageTimeSlots'

export type { GarageTimeSlotsProps } from './patterns/views/GarageTimeSlots'

/** Slots / Autoservice. */
export const GarageTimeSlots = createPattern(GarageTimeSlotsView)
