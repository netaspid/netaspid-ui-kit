import { createPattern } from './patterns/Pattern'
import { RobotBatchView } from './patterns/views/RobotBatch'

export type { RobotBatchProps } from './patterns/views/RobotBatch'

/** Batch operation / Robotics. */
export const RobotBatch = createPattern(RobotBatchView)
