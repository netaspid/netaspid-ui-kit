import { createPattern } from './patterns/Pattern'
import { RobotRelationView } from './patterns/views/RobotRelation'

export type { RobotRelationProps } from './patterns/views/RobotRelation'

/** Related item / Robotics. */
export const RobotRelation = createPattern(RobotRelationView)
