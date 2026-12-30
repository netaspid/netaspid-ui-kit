import { createPattern } from './patterns/Pattern'
import { TableTimeSlotsView } from './patterns/views/TableTimeSlots'

export type { TableTimeSlotsProps } from './patterns/views/TableTimeSlots'

/** Slots / Restaurant. */
export const TableTimeSlots = createPattern(TableTimeSlotsView)
