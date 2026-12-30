import { createPattern } from './patterns/Pattern'
import { DevSceneView } from './patterns/views/DevScene'

export type { DevSceneProps } from './patterns/views/DevScene'

/** Moving the sprint task. */
export const DevScene = createPattern(DevSceneView)
