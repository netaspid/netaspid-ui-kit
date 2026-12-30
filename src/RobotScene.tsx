import { createPattern } from './patterns/Pattern'
import { RobotSceneView } from './patterns/views/RobotScene'

export type { RobotSceneProps } from './patterns/views/RobotScene'

/** Cycle duration. */
export const RobotScene = createPattern(RobotSceneView)
