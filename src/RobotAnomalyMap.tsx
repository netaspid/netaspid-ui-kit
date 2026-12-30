import { createPattern } from './patterns/Pattern'
import { RobotAnomalyMapView } from './patterns/views/RobotAnomalyMap'

export type { RobotAnomalyMapProps } from './patterns/views/RobotAnomalyMap'

/** Map of events / Robotics. */
export const RobotAnomalyMap = createPattern(RobotAnomalyMapView)
