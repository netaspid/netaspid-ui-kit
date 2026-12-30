import { createPattern } from './patterns/Pattern'
import { RobotEventRibbonView } from './patterns/views/RobotEventRibbon'

export type { RobotEventRibbonProps } from './patterns/views/RobotEventRibbon'

/** History / Robotics. */
export const RobotEventRibbon = createPattern(RobotEventRibbonView)
