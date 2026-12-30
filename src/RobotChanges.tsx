import { createPattern } from './patterns/Pattern'
import { RobotChangesView } from './patterns/views/RobotChanges'

export type { RobotChangesProps } from './patterns/views/RobotChanges'

/** Change preview / Robotics. */
export const RobotChanges = createPattern(RobotChangesView)
