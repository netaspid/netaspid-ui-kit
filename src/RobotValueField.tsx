import { createPattern } from './patterns/Pattern'
import { RobotValueFieldView } from './patterns/views/RobotValueField'

export type { RobotValueFieldProps } from './patterns/views/RobotValueField'

/** Baseline deviation / Robotics. */
export const RobotValueField = createPattern(RobotValueFieldView)
