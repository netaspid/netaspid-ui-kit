import { createPattern } from './patterns/Pattern'
import { RecruitBookingView } from './patterns/views/RecruitBooking'

export type { RecruitBookingProps } from './patterns/views/RecruitBooking'

/** Scheduled action / Staff selection. */
export const RecruitBooking = createPattern(RecruitBookingView)
