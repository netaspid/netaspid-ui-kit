import { createPattern } from './patterns/Pattern'
import { RepairSceneView } from './patterns/views/RepairScene'

export type { RepairSceneProps } from './patterns/views/RepairScene'

/** Workshop acceptance. */
export const RepairScene = createPattern(RepairSceneView)
