import { createPattern } from './patterns/Pattern'
import { RobotShareView } from './patterns/views/RobotShare'

export type { RobotShareProps } from './patterns/views/RobotShare'

/** Metric breakdown / Robotics. */
export const RobotShare = createPattern(RobotShareView)
