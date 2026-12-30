import { createPattern } from './patterns/Pattern'
import { RobotTopologyView } from './patterns/views/RobotTopology'

export type { RobotTopologyProps } from './patterns/views/RobotTopology'

/** Links / Robotics. */
export const RobotTopology = createPattern(RobotTopologyView)
