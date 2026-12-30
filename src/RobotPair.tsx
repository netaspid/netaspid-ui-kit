import { createPattern } from './patterns/Pattern'
import { RobotPairView } from './patterns/views/RobotPair'

export type { RobotPairProps } from './patterns/views/RobotPair'

/** Record comparison / Robotics. */
export const RobotPair = createPattern(RobotPairView)
