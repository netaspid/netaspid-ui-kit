import { createPattern } from './patterns/Pattern'
import { RobotProjectionView } from './patterns/views/RobotProjection'

export type { RobotProjectionProps } from './patterns/views/RobotProjection'

/** Period forecast / Robotics. */
export const RobotProjection = createPattern(RobotProjectionView)
