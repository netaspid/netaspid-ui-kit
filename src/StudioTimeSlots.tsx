import { createPattern } from './patterns/Pattern'
import { StudioTimeSlotsView } from './patterns/views/StudioTimeSlots'

export type { StudioTimeSlotsProps } from './patterns/views/StudioTimeSlots'

/** Slots / Photo studios. */
export const StudioTimeSlots = createPattern(StudioTimeSlotsView)
