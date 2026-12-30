import { createPattern } from './patterns/Pattern'
import { RobotStatusActionView } from './patterns/views/RobotStatusAction'

export type { RobotStatusActionProps } from './patterns/views/RobotStatusAction'

/** Status action / Robotics. */
export const RobotStatusAction = createPattern(RobotStatusActionView)
