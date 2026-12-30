import { createPattern } from './patterns/Pattern'
import { RobotThresholdView } from './patterns/views/RobotThreshold'

export type { RobotThresholdProps } from './patterns/views/RobotThreshold'

/** Threshold check / Robotics. */
export const RobotThreshold = createPattern(RobotThresholdView)
