import { createPattern } from './patterns/Pattern'
import { HotelTimeSlotsView } from './patterns/views/HotelTimeSlots'

export type { HotelTimeSlotsProps } from './patterns/views/HotelTimeSlots'

/** Slots / Hotels. */
export const HotelTimeSlots = createPattern(HotelTimeSlotsView)
