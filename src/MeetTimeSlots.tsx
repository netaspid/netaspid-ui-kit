import { createPattern } from './patterns/Pattern'
import { MeetTimeSlotsView } from './patterns/views/MeetTimeSlots'

export type { MeetTimeSlotsProps } from './patterns/views/MeetTimeSlots'

/** Slots / Negotiating. */
export const MeetTimeSlots = createPattern(MeetTimeSlotsView)
