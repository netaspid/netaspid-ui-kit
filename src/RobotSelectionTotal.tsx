import { createPattern } from './patterns/Pattern'
import { RobotSelectionTotalView } from './patterns/views/RobotSelectionTotal'

export type { RobotSelectionTotalProps } from './patterns/views/RobotSelectionTotal'

/** Selection total / Robotics. */
export const RobotSelectionTotal = createPattern(RobotSelectionTotalView)
