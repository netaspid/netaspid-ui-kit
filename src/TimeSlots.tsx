import { createPattern } from './patterns/Pattern'
import { TimeSlotsView } from './patterns/views/TimeSlots'

export type { TimeSlotsProps } from './patterns/views/TimeSlots'

/** Time slots. */
export const TimeSlots = createPattern(TimeSlotsView)
