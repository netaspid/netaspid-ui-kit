import { createPattern } from './patterns/Pattern'
import { RobotSignalView } from './patterns/views/RobotSignal'

export type { RobotSignalProps } from './patterns/views/RobotSignal'

/** Analytics dashboard / Robotics. */
export const RobotSignal = createPattern(RobotSignalView)
