import { createPattern } from './patterns/Pattern'
import { RobotRuleView } from './patterns/views/RobotRule'

export type { RobotRuleProps } from './patterns/views/RobotRule'

/** Selection rule / Robotics. */
export const RobotRule = createPattern(RobotRuleView)
