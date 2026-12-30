import { createPattern } from './patterns/Pattern'
import { RobotLookupView } from './patterns/views/RobotLookup'

export type { RobotLookupProps } from './patterns/views/RobotLookup'

/** Item lookup / Robotics. */
export const RobotLookup = createPattern(RobotLookupView)
