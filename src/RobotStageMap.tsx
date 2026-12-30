import { createPattern } from './patterns/Pattern'
import { RobotStageMapView } from './patterns/views/RobotStageMap'

export type { RobotStageMapProps } from './patterns/views/RobotStageMap'

/** Transition matrix / Robotics. */
export const RobotStageMap = createPattern(RobotStageMapView)
