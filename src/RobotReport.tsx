import { createPattern } from './patterns/Pattern'
import { RobotReportView } from './patterns/views/RobotReport'

export type { RobotReportProps } from './patterns/views/RobotReport'

/** Export report / Robotics. */
export const RobotReport = createPattern(RobotReportView)
