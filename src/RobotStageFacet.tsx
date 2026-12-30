import { createPattern } from './patterns/Pattern'
import { RobotStageFacetView } from './patterns/views/RobotStageFacet'

export type { RobotStageFacetProps } from './patterns/views/RobotStageFacet'

/** Stage filter / Robotics. */
export const RobotStageFacet = createPattern(RobotStageFacetView)
