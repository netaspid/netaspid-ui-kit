import { createPattern } from './patterns/Pattern'
import { RobotBookingView } from './patterns/views/RobotBooking'

export type { RobotBookingProps } from './patterns/views/RobotBooking'

/** Scheduled action / Robotics. */
export const RobotBooking = createPattern(RobotBookingView)
