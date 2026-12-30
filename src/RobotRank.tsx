import { createPattern } from './patterns/Pattern'
import { RobotRankView } from './patterns/views/RobotRank'

export type { RobotRankProps } from './patterns/views/RobotRank'

/** Ranking / Robotics. */
export const RobotRank = createPattern(RobotRankView)
