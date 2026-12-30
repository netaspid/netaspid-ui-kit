import { createPattern } from './patterns/Pattern'
import { RobotTransferView } from './patterns/views/RobotTransfer'

export type { RobotTransferProps } from './patterns/views/RobotTransfer'

/** Ownership transfer / Robotics. */
export const RobotTransfer = createPattern(RobotTransferView)
