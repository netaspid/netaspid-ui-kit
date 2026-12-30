import { createPattern } from './patterns/Pattern'
import { RobotToggleGroupView } from './patterns/views/RobotToggleGroup'

export type { RobotToggleGroupProps } from './patterns/views/RobotToggleGroup'

/** Channels / Robotics. */
export const RobotToggleGroup = createPattern(RobotToggleGroupView)
