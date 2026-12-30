import { createPattern } from './patterns/Pattern'
import { RobotThresholdsView } from './patterns/views/RobotThresholds'

export type { RobotThresholdsProps } from './patterns/views/RobotThresholds'

/** Signal threshold / Robotics. */
export const RobotThresholds = createPattern(RobotThresholdsView)
