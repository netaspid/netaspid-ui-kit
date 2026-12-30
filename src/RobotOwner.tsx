import { createPattern } from './patterns/Pattern'
import { RobotOwnerView } from './patterns/views/RobotOwner'

export type { RobotOwnerProps } from './patterns/views/RobotOwner'

/** Assignee selection / Robotics. */
export const RobotOwner = createPattern(RobotOwnerView)
