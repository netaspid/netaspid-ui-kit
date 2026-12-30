import { createPattern } from './patterns/Pattern'
import { RobotIdentityView } from './patterns/views/RobotIdentity'

export type { RobotIdentityProps } from './patterns/views/RobotIdentity'

/** Item details / Robotics. */
export const RobotIdentity = createPattern(RobotIdentityView)
