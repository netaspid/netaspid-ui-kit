import { createPattern } from './patterns/Pattern'
import { RobotLatencyProbeView } from './patterns/views/RobotLatencyProbe'

export type { RobotLatencyProbeProps } from './patterns/views/RobotLatencyProbe'

/** Measurement / Robotics. */
export const RobotLatencyProbe = createPattern(RobotLatencyProbeView)
