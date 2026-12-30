import { createPattern } from './patterns/Pattern'
import { WaterSceneView } from './patterns/views/WaterScene'

export type { WaterSceneProps } from './patterns/views/WaterScene'

/** Flow control. */
export const WaterScene = createPattern(WaterSceneView)
