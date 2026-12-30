import { createPattern } from './patterns/Pattern'
import { ClinicTimeSlotsView } from './patterns/views/ClinicTimeSlots'

export type { ClinicTimeSlotsProps } from './patterns/views/ClinicTimeSlots'

/** Slots / Enrollment in the clinic. */
export const ClinicTimeSlots = createPattern(ClinicTimeSlotsView)
