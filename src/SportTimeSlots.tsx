import { createPattern } from './patterns/Pattern'
import { SportTimeSlotsView } from './patterns/views/SportTimeSlots'

export type { SportTimeSlotsProps } from './patterns/views/SportTimeSlots'

/** Slots / Sports clubs. */
export const SportTimeSlots = createPattern(SportTimeSlotsView)
