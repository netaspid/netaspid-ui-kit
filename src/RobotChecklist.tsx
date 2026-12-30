import { createPattern } from './patterns/Pattern'
import { RobotChecklistView } from './patterns/views/RobotChecklist'

export type { RobotChecklistProps } from './patterns/views/RobotChecklist'

/** Completeness check / Robotics. */
export const RobotChecklist = createPattern(RobotChecklistView)
