import { createPattern } from './patterns/Pattern'
import { RobotMetricView } from './patterns/views/RobotMetric'

export type { RobotMetricProps } from './patterns/views/RobotMetric'

/** Period indicator / Robotics. */
export const RobotMetric = createPattern(RobotMetricView)
